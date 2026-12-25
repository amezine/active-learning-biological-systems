// Builds the PDF and the EPUB of the book from the output of `mdbook build`.
//
//   node export.mjs [--book ../book] [--out dist] [--version 1.0.0] [--date 2026-01-31]
//
// Chrome lays out the pages. Set CHROME_PATH if it is not installed in the usual place.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright-core";
import { PDFArray, PDFDict, PDFDocument, PDFHexString, PDFName, PDFString } from "pdf-lib";
import { mathToSvg } from "./math.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const { values: args } = parseArgs({
  options: {
    book: { type: "string", default: path.join(here, "../book") },
    out: { type: "string", default: path.join(here, "dist") },
    version: { type: "string", default: "draft" },
    date: { type: "string", default: new Date().toISOString().slice(0, 10) },
  },
});
const book = path.resolve(args.book);
const out = path.resolve(args.out);
const NAME = "active-learning-biological-systems";
const SITE = "https://amezine.github.io/active-learning-biological-systems/";
const AUTHOR = "Adel Mezine";
const TITLE = "Design of experiments by active learning for the identification of dynamical biological systems";
const ABOUT = "English translation of the PhD thesis of Adel Mezine (Université Paris-Saclay, 2016, NNT 2016SACLE030), originally written in French.";
const RIGHTS = "© Adel Mezine. CC BY 4.0, except the images listed in the page “License and exceptions”.";

const readBook = (file) => fs.readFileSync(path.join(book, file), "utf8");
const escapeXml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** The table of contents, in order: [{ part }] or [{ file, title }]. */
async function readContents(page) {
  return page.evaluate((html) => {
    const doc = new DOMParser().parseFromString(html, "text/html");
    return [...doc.querySelectorAll("li.part-title, .chapter-link-wrapper > a")].map((el) =>
      el.matches("li") ? { part: el.textContent.trim() } : { file: el.getAttribute("href"), title: el.textContent.trim() });
  }, readBook("toc.html"));
}

async function buildPdf(browser, contents, file) {
  const margin = 20; // mm
  const scale = 0.85;
  const width = Math.floor(((210 - 2 * margin) / 25.4) * 96 / scale);
  const page = await browser.newPage({ viewport: { width, height: 1100 }, colorScheme: "light" });
  await page.addInitScript(() => { window.print = () => {}; });
  await page.goto(pathToFileURL(path.join(book, "print.html")).href, { waitUntil: "load" });
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.addStyleTag({ content: fs.readFileSync(path.join(here, "pdf.css"), "utf8") });
  await page.evaluate(() => document.fonts.ready);

  await page.evaluate((contents) => {
    const main = document.querySelector("main");
    const chapters = [...main.querySelectorAll("h1")];
    const files = contents.filter((c) => c.file);
    if (chapters.length !== files.length) throw new Error(`${chapters.length} titles for ${files.length} chapters`);

    // Contents, placed after the first chapter ("About this translation")
    const toc = document.createElement("div");
    toc.className = "export-toc";
    toc.innerHTML = '<h1 id="export-contents">Contents</h1>';
    const row = (cls, text, id) => {
      const p = document.createElement("p");
      p.className = cls;
      if (!id) p.textContent = text;
      else {
        p.innerHTML = '<a></a><span class="dots"></span><span class="page-number"></span>';
        p.firstChild.textContent = text;
        p.firstChild.href = "#" + id;
        p.lastChild.dataset.target = id;
      }
      toc.append(p);
    };
    const headings = [...main.querySelectorAll("h1, h2")];
    let n = 0;
    for (const entry of contents) {
      if (entry.part) { row("part", entry.part); continue; }
      const h1 = chapters[n++];
      if (n === 1) { row("chapter", "About this translation", h1.id); continue; }
      row("chapter", h1.textContent.trim(), h1.id);
      if (!/^(Chapter|Conclusion)/.test(h1.textContent.trim())) continue;
      for (let i = headings.indexOf(h1) + 1; i < headings.length && headings[i].tagName === "H2"; i++)
        row("section", headings[i].textContent.trim(), headings[i].id);
    }
    const pageBreak = [...main.children].find((el) => el.tagName === "DIV" && el.style.breakBefore === "page");
    pageBreak.after(toc, pageBreak.cloneNode());

    // Shrink what is wider than the page
    for (const el of main.querySelectorAll(".math-display, .table, .table-wrapper, .algorithm")) {
      if (el.scrollWidth > el.clientWidth + 1) {
        const inner = el.matches(".math-display") ? el.querySelector(".katex-display") ?? el : el;
        inner.style.zoom = String(Math.floor((el.clientWidth / el.scrollWidth) * 97) / 100);
      }
    }
    // Keep the shorter tables and algorithms on one page
    for (const el of main.querySelectorAll(".table, .algorithm"))
      if (el.offsetHeight < 700) el.style.breakInside = "avoid";
  }, contents);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));

  const print = () => page.pdf({
    format: "A4", scale, printBackground: true, outline: true, tagged: true,
    margin: { top: "20mm", bottom: "20mm", left: `${margin}mm`, right: `${margin}mm` },
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="width:100%;margin:0 20mm;font:8px sans-serif;color:#666;display:flex;justify-content:space-between">
      <span>Adel Mezine. English translation, version ${escapeXml(args.version)}</span><span class="pageNumber"></span></div>`,
  });

  // First pass to learn the page numbers, second pass with the numbers in the contents
  const pages = destinations(await PDFDocument.load(await print()));
  await page.evaluate((pages) => {
    for (const el of document.querySelectorAll(".page-number")) {
      if (!pages[el.dataset.target]) throw new Error("No page found for " + el.dataset.target);
      el.textContent = pages[el.dataset.target];
    }
  }, pages);
  const pdf = await PDFDocument.load(await print(), { updateMetadata: false });
  const after = destinations(pdf);
  for (const [id, n] of Object.entries(pages)) if (after[id] !== n) throw new Error(`Page of ${id} changed`);

  pdf.setTitle(TITLE, { showInWindowTitleBar: true });
  pdf.setAuthor(AUTHOR);
  pdf.setSubject(`${ABOUT} ${RIGHTS}`);
  pdf.setKeywords([SITE, `version ${args.version}`]);
  pdf.setCreationDate(new Date(args.date));
  pdf.setModificationDate(new Date(args.date));
  fs.writeFileSync(file, await pdf.save());
  await page.close();
  return pdf.getPageCount();
}

/** Page number of every link target of a PDF written by Chrome. */
function destinations(pdf) {
  const pageNumbers = new Map(pdf.getPages().map((p, i) => [p.ref.toString(), i + 1]));
  const result = {};
  const add = (key, value) => {
    const target = pdf.context.lookup(value);
    const array = target instanceof PDFDict ? target.lookup(PDFName.of("D")) : target;
    if (array instanceof PDFArray) result[decodeURIComponent(key)] = pageNumbers.get(array.get(0).toString());
  };
  const old = pdf.catalog.lookup(PDFName.of("Dests"));
  if (old instanceof PDFDict) for (const [k, v] of old.entries()) add(k.decodeText(), v);
  const walk = (node) => {
    const names = node.lookup(PDFName.of("Names"));
    for (let i = 0; names && i < names.size(); i += 2) {
      const key = names.lookup(i);
      if (key instanceof PDFString || key instanceof PDFHexString) add(key.decodeText(), names.get(i + 1));
    }
    const kids = node.lookup(PDFName.of("Kids"));
    for (let i = 0; kids && i < kids.size(); i++) walk(kids.lookup(i));
  };
  const tree = pdf.catalog.lookup(PDFName.of("Names"))?.lookup(PDFName.of("Dests"));
  if (tree) walk(tree);
  return result;
}

async function buildEpub(browser, contents, file) {
  const page = await browser.newPage();
  const chapters = contents.filter((c) => c.file);
  const dir = path.join(out, "epub");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(path.join(dir, "META-INF"), { recursive: true });
  fs.mkdirSync(path.join(dir, "OEBPS/images"), { recursive: true });
  const images = new Set();

  for (const chapter of chapters) {
    chapter.xhtml = chapter.file.replace(/\.html$/, ".xhtml");
    const result = await page.evaluate(({ html, files }) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const main = doc.querySelector("main");
      const math = [];
      const placeholder = (tex, display) => {
        const span = doc.createElement("span");
        span.setAttribute("data-math", math.length);
        math.push({ tex, display });
        return span;
      };
      for (const code of main.querySelectorAll("pre code.language-math")) {
        const div = doc.createElement("div");
        div.className = "math-display";
        let tag;
        const tex = code.textContent.trim().replace(/\\tag\{([^}]*)\}/, (_, t) => { tag = t; return ""; });
        div.append(placeholder(tex, true));
        if (tag) {
          const label = doc.createElement("span");
          label.className = "tag";
          label.textContent = `(${tag})`;
          div.append(" ", label);
        }
        (code.closest("pre.playground") ?? code.closest("pre")).replaceWith(div);
      }
      for (const code of main.querySelectorAll("code")) {
        const before = code.previousSibling, after = code.nextSibling;
        if (before?.nodeType !== 3 || after?.nodeType !== 3 || !before.data.endsWith("$") || !after.data.startsWith("$")) continue;
        before.data = before.data.slice(0, -1);
        after.data = after.data.slice(1);
        const span = placeholder(code.textContent, false);
        code.replaceWith(span);
        const punctuation = /^[.,;:)\]?!’'"”]+/.exec(after.data)?.[0];
        if (punctuation) {
          const keep = doc.createElement("span");
          keep.className = "nowrap";
          span.replaceWith(keep);
          keep.append(span, punctuation);
          after.data = after.data.slice(punctuation.length);
        }
      }
      for (const a of main.querySelectorAll("a.header")) a.replaceWith(...a.childNodes);
      for (const el of main.querySelectorAll("button, script")) el.remove();
      for (const a of main.querySelectorAll("a[href]")) {
        const [, target, hash] = /^([^#]*)(#.*)?$/.exec(a.getAttribute("href"));
        if (files.includes(target)) a.setAttribute("href", target.replace(/\.html$/, ".xhtml") + (hash ?? ""));
      }
      for (const el of main.querySelectorAll("figure[style]")) {
        const width = /--w:\s*([^;]+)/.exec(el.getAttribute("style"))?.[1];
        if (width) for (const img of el.querySelectorAll("img")) img.setAttribute("style", `width: ${width}`);
        el.removeAttribute("style");
      }
      const images = [...main.querySelectorAll("img")].map((img) => img.getAttribute("src"));
      const headings = [...main.querySelectorAll("h1, h2")].map((h) => ({ level: +h.tagName[1], id: h.id, text: h.textContent.trim() }));
      const body = doc.createElement("section");
      body.append(...main.childNodes);
      return { xhtml: new XMLSerializer().serializeToString(body), math, images, headings };
    }, { html: readBook(chapter.file), files: chapters.map((c) => c.file) });

    const body = result.xhtml.replace(/<span data-math="(\d+)"\s*(?:\/>|><\/span>)/g, (_, i) => mathToSvg(result.math[i]));
    if (body.includes("data-math=")) throw new Error("Formula left in " + chapter.file);
    chapter.headings = result.headings;
    chapter.hasSvg = result.math.length > 0;
    result.images.forEach((src) => images.add(src));
    fs.writeFileSync(path.join(dir, "OEBPS", chapter.xhtml), xhtml(chapter.headings[0].text, body));
  }
  await page.close();

  for (const src of images) {
    const target = path.join(dir, "OEBPS", src);
    if (src.endsWith(".svg")) fs.writeFileSync(target, uniqueIds(readBook(src)));
    else fs.copyFileSync(path.join(book, src), target);
  }
  fs.copyFileSync(path.join(here, "epub.css"), path.join(dir, "OEBPS/epub.css"));
  fs.writeFileSync(path.join(dir, "mimetype"), "application/epub+zip");
  fs.writeFileSync(path.join(dir, "META-INF/container.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles><rootfile full-path="OEBPS/book.opf" media-type="application/oebps-package+xml"/></rootfiles>
</container>
`);
  fs.writeFileSync(path.join(dir, "OEBPS/nav.xhtml"), xhtml("Contents", navigation(contents)));

  const types = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
  const digest = createHash("sha256").update(SITE).digest("hex");
  const uuid = [digest.slice(0, 8), digest.slice(8, 12), "5" + digest.slice(13, 16), "8" + digest.slice(17, 20), digest.slice(20, 32)].join("-");
  fs.writeFileSync(path.join(dir, "OEBPS/book.opf"),
    `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="en">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="id">urn:uuid:${uuid}</dc:identifier>
    <dc:title>${escapeXml(TITLE)}</dc:title>
    <dc:creator>${AUTHOR}</dc:creator>
    <dc:language>en</dc:language>
    <dc:date>${args.date}</dc:date>
    <dc:description>${escapeXml(`${ABOUT} Version ${args.version}.`)}</dc:description>
    <dc:rights>${escapeXml(RIGHTS)}</dc:rights>
    <dc:source>https://theses.fr/2016SACLE030</dc:source>
    <meta property="dcterms:modified">${args.date}T00:00:00Z</meta>
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
    <item id="css" href="epub.css" media-type="text/css"/>
${chapters.map((c, i) => `    <item id="c${i}" href="${c.xhtml}" media-type="application/xhtml+xml"${c.hasSvg ? ' properties="svg"' : ""}/>`).join("\n")}
${[...images].map((src, i) => `    <item id="i${i}" href="${src}" media-type="${types[path.extname(src)]}"/>`).join("\n")}
  </manifest>
  <spine>
    <itemref idref="c0"/>
    <itemref idref="nav"/>
${chapters.slice(1).map((_, i) => `    <itemref idref="c${i + 1}"/>`).join("\n")}
  </spine>
</package>
`);
  fs.rmSync(file, { force: true });
  execFileSync("zip", ["-X0q", file, "mimetype"], { cwd: dir });
  execFileSync("zip", ["-Xr9q", file, "META-INF", "OEBPS"], { cwd: dir });
  fs.rmSync(dir, { recursive: true });
  return chapters.length;
}

/** Some figures define the same gradient twice. Only the first definition counts, so the other ids can go. */
function uniqueIds(svg) {
  const seen = new Set();
  return svg.replace(/ id=(["'])(.*?)\1/g, (all, _, id) => (seen.has(id) ? "" : (seen.add(id), all)));
}

const xhtml = (title, body) => `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en" xml:lang="en">
<head><meta charset="UTF-8"/><title>${escapeXml(title)}</title><link rel="stylesheet" type="text/css" href="epub.css"/></head>
<body>
${body}
</body>
</html>
`;

function navigation(contents) {
  const link = (href, text) => `<a href="${href}">${escapeXml(text)}</a>`;
  const chapter = (c, i) => {
    const [h1, ...rest] = c.headings;
    const sections = rest.filter((h) => h.level === 2);
    return `<li>${link(c.xhtml, i === 0 ? c.title : h1.text)}${sections.length && /^(Chapter|Conclusion)/.test(h1.text)
      ? `<ol>${sections.map((h) => `<li>${link(`${c.xhtml}#${h.id}`, h.text)}</li>`).join("")}</ol>` : ""}</li>`;
  };
  // Chapters that follow a part title go under it, until the conclusion
  let html = "", inPart = false, first = true;
  for (const entry of contents) {
    const closes = entry.part || (inPart && !/^chapter-/.test(entry.file));
    if (inPart && closes) { html += "</ol></li>\n"; inPart = false; }
    if (entry.part) { html += `<li><span>${escapeXml(entry.part)}</span><ol>\n`; inPart = true; continue; }
    html += chapter(entry, first ? 0 : 1) + "\n";
    first = false;
  }
  if (inPart) html += "</ol></li>";
  return `<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>\n${html}</ol></nav>`;
}

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
try {
  const page = await browser.newPage();
  const contents = await readContents(page);
  const pdf = path.join(out, `${NAME}.pdf`);
  const epub = path.join(out, `${NAME}.epub`);
  console.log(`${pdf}: ${await buildPdf(browser, contents, pdf)} pages`);
  console.log(`${epub}: ${await buildEpub(browser, contents, epub)} chapters`);
} finally {
  await browser.close();
}
