/* =============================================
   Shared MathJax configuration for blog posts
   =============================================
   Load in the post <head>, BEFORE the MathJax script. MathJax is pinned to an
   exact version, so a new release on the CDN can't change how existing posts render:

     <script src="../mathjax-config.js"></script>
     <script src="https://cdn.jsdelivr.net/npm/mathjax@4.1.3/tex-chtml-nofont.js" async></script>

   Post-specific macros can be added in between:

     <script>Object.assign(MathJax.tex.macros, { C: '{\\mathcal{C}}' });</script>
   ============================================= */

/* Text that touches a formula stays on its line: the period or colon after it, the bracket
   before it, the hyphen in "$n$-qubit". Safari would otherwise break the line in between. */
function keepTogether(math) {
  const formula = math.typesetRoot;
  if (math.display || !formula || formula.parentNode.style.whiteSpace) return; // or already done
  const before = formula.previousSibling, after = formula.nextSibling;
  const head = before?.nodeType === Node.TEXT_NODE && before.data.match(/[^\s\-–—]+$/);
  const tail = after?.nodeType === Node.TEXT_NODE && after.data.match(/^(?:[^\s\-–—]+[\-–—]?|[\-–—])/);
  if (!head && !tail) return;
  const together = document.createElement('span');
  together.style.whiteSpace = 'nowrap';
  formula.before(together);
  if (head) together.append(before.splitText(head.index));
  together.append(formula);
  if (tail) {
    after.splitText(tail[0].length);
    together.append(after);
  }
}

/* Until its spoken text is ready, MathJax 4.1.3 answers a click on an equation number by opening a
   page called "null". The link still has its address then, so the browser follows it instead. */
addEventListener('click', event => {
  if (event.target.closest?.('mjx-container a[href]')) event.stopPropagation();
}, true);

window.MathJax = {
  tex: {
    tags: 'ams',
    inlineMath:  [['$', '$'], ['\\(', '\\)']],
    displayMath: [['$$', '$$'], ['\\[', '\\]']],
    macros: {
      /* Physics-package equivalents */
      ket:    ['{\\left| #1 \\right\\rangle}', 1],
      bra:    ['{\\left\\langle #1 \\right|}', 1],
      braket: ['{\\left\\langle #1 \\mid #2 \\right\\rangle}', 2],
      mel:    ['{\\left\\langle #1 \\right| #2 \\left| #3 \\right\\rangle}', 3],
      ketbra: ['{\\left| #1 \\right\\rangle\\!\\left\\langle #1 \\right|}', 1],
      expect: ['{\\left\\langle #1 \\right\\rangle}', 1],
      Tr:     '{\\operatorname{Tr}}',
      Vec:    ['{\\vec{#1}}', 1],
      /* dsfont equivalent (\mathds{1} for the identity) */
      mathds: ['{\\mathbb{#1}}', 1],
    }
  },
  /* Palatino-style math (TeX Gyre Pagella) to match the Palatino text. The -nofont
     MathJax build loads it from the CDN at MathJax's own version, so it is pinned too.
     A displayed equation wider than the column is broken across lines instead of
     scrolling sideways. Lines break a little before the edge because MathJax slightly
     underestimates the room an equation number needs, which counts for more on phones. */
  output: {
    font: 'mathjax-pagella',
    displayOverflow: 'linebreak',
    linebreaks: { width: matchMedia('(max-width: 36rem)').matches ? '91%' : '94%' }
  },
  options: {
    skipHtmlTags: ['script', 'noscript', 'style', 'textarea', 'pre'],
    /* Right after MathJax puts the formulas on the page (its step 200), so no line moves later on. */
    renderActions: {
      keepTogether: [201, doc => { for (const math of doc.math) keepTogether(math); }, keepTogether]
    }
  }
};
