/* Host navigation only. The original studio implementation is preserved. */
(() => {
  const bar = document.createElement('aside');
  bar.className = 'buildvo-demo-bar';
  bar.setAttribute('aria-label', 'Buildvo demo navigation');
  bar.innerHTML = '<a href="/#demos" class="buildvo-back">buildvo<span> / demo collection</span></a><span class="buildvo-demo-label">You’re exploring a concept website</span><a href="/#contact" class="buildvo-demo-cta">I like this website</a>';
  document.body.prepend(bar);
  document.querySelectorAll('a[href="https://buildvo.in"]').forEach(a => { a.href='/'; a.removeAttribute('target'); });
})();
