# Active learning for biological systems
English translation of my PhD thesis (Université Paris-Saclay, 2016): active learning for the design of experiments to identify biological dynamical systems. Built with mdBook.

The original thesis, *Conduite d'expériences par apprentissage actif pour l'identification de systèmes dynamiques biologiques* ([NNT 2016SACLE030](https://theses.fr/2016SACLE030)), is in French and is the only official version. Read the translation on [its website](https://amezine.github.io/active-learning-biological-systems/), or here on GitHub, starting with the [summary for non-specialists](src/in-brief.md), the [preface](src/preface.md) or the [table of contents](src/SUMMARY.md). It can also be [downloaded as a PDF or an EPUB](https://github.com/amezine/active-learning-biological-systems/releases/latest).

## Build

    mdbook serve --open     # preview, rebuilt at each change
    mdbook build            # writes the site to book/

Built and tested with mdBook 0.5.4. No plugin is needed.

Each change on the `main` branch rebuilds the website and publishes it on GitHub Pages (`.github/workflows/pages.yml`).

### PDF and EPUB

    mdbook build
    cd export
    npm ci
    npm run build           # writes both files to export/dist/

This needs Node.js 20 or later, `zip` and Google Chrome (or set `CHROME_PATH` to another Chromium). Chrome prints the PDF, and MathJax draws the formulas of the EPUB as images, because many e-readers cannot display mathematics.

To publish a new version, create a release on GitHub with a tag such as `v1.1.0`. `.github/workflows/export.yml` then builds both files and adds them to the release after a few minutes.

## Files

- `src/`: one Markdown file per chapter. `preface.md` is the first page, `SUMMARY.md` the table of contents.
- `src/corrections.md`: the list of the corrections to the original. Each corrected equation or figure also has a note titled "Erratum": a quote block whose first line is `> **Erratum**`, inside a `<div class="correction">`.
- `src/images/`: the figures (SVG, and PNG or JPG for photographs).
- `src/katex/`: a local copy of KaTeX, which draws the formulas, also offline.
- `theme/`: the stylesheet and the lines that load KaTeX.
- `export/`: the program that makes the PDF and the EPUB.
- `figures-src/`: the TikZ sources of the figures, with English labels.

## License

[CC BY 4.0](LICENSE), except for the images and files by other people listed in [LICENSE-EXCEPTIONS.md](LICENSE-EXCEPTIONS.md). That file is also shown in the book, on the page "License and exceptions".

## Formulas

Inline formulas are written `` $`x^2`$ `` and displayed formulas go in a ` ```math ` block, the syntax that GitHub and GitLab also read. Equation numbers are written with `\tag{}`.

Activation terms are written in `\color{#2F6B9A}` (steel blue) and inhibition terms in `\color{#B0483A}` (brick red). `theme/thesis.css` replaces them with lighter shades on the dark themes, and `figures-src/preamble.tex` defines the same two colors for the figures. To change a color, change it in these three places.

## Rebuild a figure

Edit `figures-src/schemas/<name>.tex`, then:

    cd figures-src
    ./build.sh schemas/<name>.tex                       # writes out/<name>.svg
    npx svgo --config svgo.config.js out/<name>.svg     # optional, makes the file smaller
    cp out/<name>.svg ../src/images/

`build.sh` needs TeX Live (standalone, pgf, pgfplots), dvisvgm and poppler-utils.
