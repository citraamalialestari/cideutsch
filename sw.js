/*! Deutsch Cifocus © 2026 CAL. Semua hak dilindungi / All rights reserved. Lihat LICENSE. */
/* Deutsch Cifocus · service worker. Hanya menghapus cache berawalan dcf- dan cache lama aplikasi Jerman ini (deutsch-v1, deutsch-v2). */
const CACHE = "dcf-v1";
const OLD = ["deutsch-v1", "deutsch-v2"];
const FILES = ["./","./app.css","./arena.js","./aussprache.html","./bank.js","./boot.js","./core.js","./data-a1.js","./data-abc.js","./data-chat.js","./data-karte.js","./data-saetze.js","./data-gespr.js","./talk.js","./play.js","./data-a2.js","./data-aus.js","./data-b1.js","./data-g.js","./data-hilfe-en.js","./data-m1.js","./data-sima1.js","./data-sima2.js","./data-simb1.js","./data-story.js","./data-story2.js","./data-ta1.js","./data-ta2.js","./data-tr.js","./data-ui.js","./data-ui2.js","./data-ui3.js","./data-ui4.js","./data-wa1.js","./data-wa2.js","./data-wb1.js","./data-wb1b.js","./data-b2.js","./data-c1.js","./data-wb2.js","./data-wc1.js","./data-ta3.js","./data-g2.js","./data-wr2.js","./data-simb2.js","./data-simc1.js","./data-wr.js","./data-x.js","./fritzi.js","./icon-180.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./index.html","./manifest.webmanifest","./pages.js","./pages2.js","./scene.js","./sim.js","./sim2.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "reload" }).then(r => { if (!r.ok) throw new Error(f); return c.put(f, r) })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith("dcf-") && k !== CACHE) || OLD.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const V = "14"; /* sama dengan ?v= di index.html dan core.js */
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url); if (url.origin !== location.origin) return;
  const scope = new URL(self.registration.scope); if (!url.pathname.startsWith(scope.pathname)) return;
  const cached = () => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }));
  if (req.mode === "navigate") { e.respondWith(fetch(req).catch(() => cached().then(h => h || caches.open(CACHE).then(c => c.match("./index.html"))))); return; }
  const v = url.searchParams.get("v");
  /* versi lain (index.html lebih baru): ambil dari jaringan dulu, supaya file lama dan baru tidak tercampur */
  if (v && v !== V) { e.respondWith(fetch(req).catch(() => cached().then(h => h || Response.error()))); return; }
  e.respondWith(cached().then(h => h || fetch(req)));
});
