'use strict';
/* Start: tema, tab bawah, splash, router, service worker */
const TABI = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  learn: '<path d="M4 5c3-1 6-1 8 1v14c-2-2-5-2-8-1zM20 5c-3-1-6-1-8 1v14c2-2 5-2 8-1z"/>',
  practice: '<path d="M14 4l6 6-10 10H4v-6z"/><path d="M12 6l6 6"/>',
  arena: '<path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
  sim: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
  progress: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'
};
function paintTabs() { $('#tabs').innerHTML = TABS.map(k => `<a href="#/${k === 'home' ? '' : k}" data-r="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${TABI[k]}</svg><span>${esc(T(k))}</span></a>`).join(''); const h = (location.hash.slice(2).split(/[/?]/)[0]) || 'home'; $$('#tabs a').forEach(a => a.setAttribute('aria-current', a.dataset.r === h ? 'page' : 'false')) }
function applyTheme() { const dark = CFG.theme === 'dark' || (CFG.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; const mt = $('meta[name=theme-color]'); if (mt) mt.content = dark ? '#1f1d1a' : '#f7efe2' }
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme) } catch (e) {}
document.addEventListener('click', e => { if (e.target.closest('button, .opt, a, .chip')) { sfxUnlock() } }, true);
(function boot() {
  applyLang(); applyTheme(); paintTabs();
  addEventListener('hashchange', router); router();
  const sp = $('#splash'); if (sp) setTimeout(() => { sp.classList.add('off'); setTimeout(() => sp.remove(), 400) }, MOTION ? 1500 : 400);
  if (CFG.wald) { const once = () => { wald(true); removeEventListener('pointerdown', once) }; addEventListener('pointerdown', once) }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
