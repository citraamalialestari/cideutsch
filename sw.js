/* Deutsch Cifocus · service worker. Hanya menghapus cache berawalan dcf- dan cache lama aplikasi Jerman ini (deutsch-v1, deutsch-v2). */
const CACHE = "dcf-v4";
const OLD = ["deutsch-v1", "deutsch-v2"];
const FILES = ["./","./app.css?v=4","./arena.js?v=4","./aussprache.html","./bank.js?v=4","./boot.js?v=4","./core.js?v=4","./data-a1.js?v=4","./data-aus.js?v=4","./data-sima1.js?v=4","./data-story.js?v=4","./data-ta1.js?v=4","./data-ui.js?v=4","./data-ui2.js?v=4","./data-ui3.js?v=4","./data-hilfe-en.js?v=4","./data-wa1.js?v=4","./fritzi.js?v=4","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest","./pages.js?v=4","./pages2.js?v=4","./sim.js?v=4","./scene.js?v=4"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "reload" }).then(r => { if (!r.ok) throw new Error(f); return c.put(f, r) })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith("dcf-") && k !== CACHE) || OLD.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope); if (!url.pathname.startsWith(scope.pathname)) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => { if (res && res.ok) caches.open(CACHE).then(c => c.put("./index.html", res.clone())); return res; }).catch(() => caches.open(CACHE).then(c => c.match("./index.html"))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => hit || (url.search ? null : c.match(req, { ignoreSearch: true }))).then(hit => {
    const net = fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(res => { if (res && res.ok && res.type === "basic") c.put(req, res.clone()); return res; }).catch(() => hit || Response.error());
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })));
});
