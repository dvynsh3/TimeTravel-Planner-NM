// Network-first service worker: always tries the latest version, falls back to the cache when offline.
const CACHE = 'time-travel-planner-v2.1.0';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-512-maskable.png'];
const cachePut = (request, response) => caches.open(CACHE).then(c => c.put(request, response)).catch(() => {});

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const request = e.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // never touch or cache cross-origin responses

  const respond = fallbackForNavigation => fetch(request).then(response => {
    if (response && response.ok && response.type !== 'opaque') cachePut(request, response.clone());
    return response;
  }).catch(() => caches.match(request).then(hit => hit || (fallbackForNavigation ? caches.match('index.html') : undefined)));

  if (request.mode === 'navigate') {
    e.respondWith(respond(true));
    return;
  }

  // Assets never fall back to HTML. A missing script/image must not receive an HTML body.
  e.respondWith(respond(false));
});
