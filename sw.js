// Template: vite.config.ts fills in the version and file list at build time.
const CACHE = 'numbersnipe-aa389fe73fa6';
const FILES = [
  "./",
  "assets/casalu-70bNS4lL.webp",
  "assets/de-DkCig8pu.js",
  "assets/es-Bvhr6XUd.js",
  "assets/flowlyne-Cacf8cZg.webp",
  "assets/fr-DhS1L2l0.js",
  "assets/index-4VNzK0yk.js",
  "assets/index-sRtix9s9.css",
  "assets/lenaland-Z7oouHgK.webp",
  "assets/nl-B3jz6BSL.js",
  "assets/panel-C9W2b_HV.js",
  "assets/recreo-C_iVTUuK.webp",
  "assets/remote-cO4hw_kj.js",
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
