/* Deutsch Cifocus · service worker. Hanya menghapus cache berawalan dcf- dan cache lama aplikasi Jerman ini (deutsch-v1, deutsch-v2). */
const CACHE = "dcf-v3";
const OLD = ["deutsch-v1", "deutsch-v2"];
const FILES = ["./","./app.css","./arena.js","./aussprache.html","./bank.js","./boot.js","./core.js","./data-a1.js","./data-aus.js","./data-sima1.js","./data-story.js","./data-ta1.js","./data-ui.js","./data-ui2.js","./data-ui3.js","./data-hilfe-en.js","./data-wa1.js","./fritzi.js","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest","./pages.js","./pages2.js","./sim.js","./scene.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith("dcf-") && k !== CACHE) || OLD.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope); if (!url.pathname.startsWith(scope.pathname)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => { if (res && res.ok && res.type === "basic") c.put(req, res.clone()); return res; })
      .catch(() => hit || (req.mode === "navigate" ? c.match("./index.html") : Response.error()));
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  })));
});
