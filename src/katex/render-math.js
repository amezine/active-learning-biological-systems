// Renders the formulas of the book with KaTeX.
//   inline:  $`x^2`$            -> $<code>x^2</code>$
//   display: ```math ... ```    -> <pre><code class="language-math">
(function () {
  "use strict";
  function render(tex, target, displayMode) {
    try {
      katex.render(tex, target, { displayMode: displayMode, throwOnError: false, strict: "ignore" });
    } catch (e) {
      target.textContent = tex;
      console.error(e);
    }
  }
  function run() {
    document.querySelectorAll("main pre code.language-math").forEach(function (code) {
      var pre = code.closest("pre");
      var div = document.createElement("div");
      div.className = "math-display";
      render(code.textContent.trim(), div, true);
      // mdBook may wrap <pre> in another <pre class="playground">
      pre.replaceWith(div);
    });
    document.querySelectorAll("main code:not([class*='language-math'])").forEach(function (code) {
      var before = code.previousSibling, after = code.nextSibling;
      if (!before || !after || before.nodeType !== 3 || after.nodeType !== 3) return;
      if (!before.data.endsWith("$") || !after.data.startsWith("$")) return;
      before.data = before.data.slice(0, -1);
      after.data = after.data.slice(1);
      var span = document.createElement("span");
      span.className = "math-inline";
      render(code.textContent, span, false);
      code.replaceWith(span);
      // keep the punctuation that follows on the same line as the formula
      var p = /^[.,;:)\]?!’'"”]+/.exec(after.data);
      if (p) {
        var keep = document.createElement("span");
        keep.style.whiteSpace = "nowrap";
        span.replaceWith(keep);
        keep.append(span, p[0]);
        after.data = after.data.slice(p[0].length);
      }
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
