// Template: vite.config.ts fills in the version and file list at build time.
const CACHE = 'numbersnipe-c1a91c3eac62';
const FILES = [
  "./",
  "assets/de-BCqn9itQ.js",
  "assets/es-CX1WWc4z.js",
  "assets/fr-BJ7MA_n_.js",
  "assets/index-CkHbajEm.css",
  "assets/index-Vsx7bP7l.js",
  "assets/nl-BxIqnrgr.js",
  "icons/apple-touch-icon.png",
  "icons/numbersnipe-192.png",
  "icons/numbersnipe-512.png",
  "icons/numbersnipe-maskable-512.png",
  "icons/numbersnipe.svg",
  "manifest.webmanifest",
  "privacy.html"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith('numbersnipe-') && key !== CACHE).map((key) => caches.delete(key)))));
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  // The realtime server lives on another origin and is never cached.
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    // Online visitors always get the newest page; the cached one is for offline play.
    event.respondWith(fetch(request).catch(() => caches.match('./', { cacheName: CACHE })));
    return;
  }
  event.respondWith(caches.match(request, { cacheName: CACHE }).then((hit) => hit ?? fetch(request)));
});
