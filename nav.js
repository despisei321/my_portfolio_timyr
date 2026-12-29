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
try{
 const tag=new URLSearchParams(location.search).get('utm_source');
 if(tag&&/^[a-zA-Z0-9_-]{1,40}$/.test(tag))sessionStorage.setItem('timur_src',tag);
}catch{}

if(location.origin==='https://despisei321.github.io'&&location.pathname.startsWith('/my_portfolio_timyr/')){
 fetch('https://timur-portfolio.duckdns.org/bridge/view',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({page:location.pathname.endsWith('/pricing.html')?'pricing':'page'}),keepalive:true}).catch(()=>{});
}
