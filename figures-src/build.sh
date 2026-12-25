#!/bin/sh
# Rebuild the SVG figures from their (English) TikZ sources.
# Usage: ./build.sh [schemas/name.tex ...]      -> writes out/name.svg
# Pure TikZ figures go through latex + dvisvgm, which gives small SVGs with
# native gradients. Figures that embed a vector drawing from graphics/ go
# through pdflatex + pdftocairo.
# Needs: TeX Live (standalone, pgf, pgfplots), dvisvgm, poppler-utils.
cd "$(dirname "$0")" || exit 1
mkdir -p build out
[ $# -eq 0 ] && set -- schemas/*.tex
for f in "$@"; do echo "$f"; done | xargs -P4 -I{} sh -c '
  n=$(basename {} .tex); o="-interaction=nonstopmode -halt-on-error -output-directory=build -jobname=fig-$n"
  if [ "${n#raster_}" != "$n" ]; then
    pdflatex $o {} >build/$n.txt 2>&1 && pdftoppm -png -r 90 -singlefile build/fig-$n.pdf out/$n || echo "FAILED $n"
  elif grep -qE "inputgraphic|includegraphics" {}; then
    pdflatex $o {} >build/$n.txt 2>&1 && pdftocairo -svg build/fig-$n.pdf out/$n.svg || echo "FAILED $n"
  else
    latex $o "\def\pgfsysdriver{pgfsys-dvisvgm.def}\PassOptionsToPackage{dvisvgm}{graphicx}\PassOptionsToPackage{dvisvgm}{xcolor}\input{{}}" >build/$n.txt 2>&1 &&
    dvisvgm --no-fonts --exact-bbox --bbox=papersize -o out/$n.svg build/fig-$n.dvi >>build/$n.txt 2>&1 || echo "FAILED $n"
  fi'
