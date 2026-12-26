// Native cross-document view transitions where supported; short exit animation elsewhere.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link || reduced.matches || document.startViewTransition || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;
  const url = new URL(link.href, location.href);
  if (url.origin !== location.origin || url.pathname === location.pathname || !url.pathname.endsWith('.html')) return;
  event.preventDefault();
  document.body.classList.add('leaving');
  setTimeout(() => location.assign(url.href), 160);
});
window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));
