# Active learning for biological systems
English translation of my PhD thesis (Université Paris-Saclay, 2016): active learning for the design of experiments to identify biological dynamical systems. Built with mdBook.

The original thesis, *Conduite d'expériences par apprentissage actif pour l'identification de systèmes dynamiques biologiques* ([NNT 2016SACLE030](https://theses.fr/2016SACLE030)), is in French and is the only official version. Read the translation on [its website](https://amezine.github.io/active-learning-biological-systems/), or here on GitHub, starting with the [preface](src/preface.md) or the [table of contents](src/SUMMARY.md).

## Build

    mdbook serve --open     # preview, rebuilt at each change
    mdbook build            # writes the site to book/

Built and tested with mdBook 0.5.4. No plugin is needed.

Each change on the `main` branch rebuilds the website and publishes it on GitHub Pages (`.github/workflows/pages.yml`).

## Files

- `src/`: one Markdown file per chapter. `preface.md` is the first page, `SUMMARY.md` the table of contents.
- `src/corrections.md`: the list of the corrections to the original. Each corrected equation or figure also has a note titled "Erratum": a quote block whose first line is `> **Erratum**`, inside a `<div class="correction">`.
- `src/images/`: the figures (SVG, and PNG or JPG for photographs).
- `src/katex/`: a local copy of KaTeX, which draws the formulas, also offline.
- `theme/`: the stylesheet and the lines that load KaTeX.
- `figures-src/`: the TikZ sources of the figures, with English labels.

## License

[CC BY 4.0](LICENSE), except for the images and files by other people listed in [LICENSE-EXCEPTIONS.md](LICENSE-EXCEPTIONS.md). That file is also shown in the book, on the page "License and exceptions".

## Formulas

Inline formulas are written `` $`x^2`$ `` and displayed formulas go in a ` ```math ` block, the syntax that GitHub and GitLab also read. Equation numbers are written with `\tag{}`.

## Rebuild a figure

Edit `figures-src/schemas/<name>.tex`, then:

    cd figures-src
    ./build.sh schemas/<name>.tex                       # writes out/<name>.svg
    npx svgo --config svgo.config.js out/<name>.svg     # optional, makes the file smaller
    cp out/<name>.svg ../src/images/

`build.sh` needs TeX Live (standalone, pgf, pgfplots), dvisvgm and poppler-utils.
