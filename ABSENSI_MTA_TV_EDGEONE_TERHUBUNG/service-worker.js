const CACHE_NAME = "absensi-mta-shell-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./app-config.js",
  "./manifest.json",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const req = event.request;
  const url = new URL(req.url);
  // Cache hanya aset shell dari domain hosting ini. Jangan cache permintaan
  // ke Google Apps Script karena data absensi harus selalu diminta secara live.
  if (url.origin !== self.location.origin || req.method !== "GET") return;
  if (req.mode === "navigate") {
    event.respondWith(fetch(req).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
