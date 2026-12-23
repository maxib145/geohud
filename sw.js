/* Service Worker – offline-fähige PWA
   Eigene Dateien: network-first (Updates von studyData.js kommen sofort an, offline gibt's den Cache).
   CDN (KaTeX, highlight.js, Fonts): cache-first.
   Bei größeren Änderungen VERSION hochzählen. */
const VERSION = "geo-v17";
const SHELL = ["./", "index.html", "subjects.js", "studyData.js", "manifest.webmanifest",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  "pdf/mathe1-trigonometrie-letzte-klausur.pdf",
  "pdf/mathe1-trigonometrie-2019.pdf",
  "pdf/mathe1-analysis-letzte-klausur.pdf",
  "pdf/mathe2-fehlerlehre-letzte-klausur.pdf",
  "pdf/mathe2-analysis-lineare-algebra-letzte-klausur.pdf",
  "pdf/mathe2-fehlerlehre-2024.pdf",
  "pdf/mathe2-fehlerlehre-2023.pdf",
  "pdf/mathe2-fehlerlehre-2022.pdf",
  "pdf/oop-klausur-2026.pdf",
  "pdf/oop-klausur-2024.pdf"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    }).catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  }
});
