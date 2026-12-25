// Draws a TeX formula as an SVG image, which every e-reader can show.
import { liteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import { AllPackages } from "mathjax-full/js/input/tex/AllPackages.js";
import { mathjax } from "mathjax-full/js/mathjax.js";
import { SVG } from "mathjax-full/js/output/svg.js";

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);
const document = mathjax.document("", {
  // No "noerrors" and "noundefined", so that a formula MathJax cannot read stops the build
  InputJax: new TeX({
    packages: AllPackages.filter((p) => !["noerrors", "noundefined", "bussproofs"].includes(p)),
    formatError: (_, error) => { throw error; },
  }),
  OutputJax: new SVG({ fontCache: "none" }),
});

const escapeXml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function mathToSvg({ tex, display }) {
  let node;
  try {
    node = document.convert(tex, { display });
  } catch (error) {
    throw new Error(`${error.message} in the formula ${tex}`);
  }
  return adaptor.innerHTML(node)
    .replace(/ (data-[\w-]+|focusable)="[^"]*"/g, "")
    .replace(/^<svg /, `<svg class="math" aria-label="${escapeXml(tex.replace(/\s+/g, " ").trim())}" `);
}
