// WordWise service worker: makes the app installable and lets it open offline.
// Change VERSION whenever you want every phone to fetch fresh files.
const VERSION = 'wordwise-v2';
const APP_FILES = [
  './', './index.html', './css/style.css', './js/data.js', './js/app.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Never cache AI requests.
  if (url.hostname.includes('generativelanguage.googleapis.com')) return;
  // App files and Google Fonts: show the saved copy instantly, refresh it in the background.
  if (url.origin === location.origin || url.hostname.includes('fonts.g')) {
    e.respondWith(caches.open(VERSION).then(async cache => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const fresh = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
        return res;
      }).catch(() => cached);
      return cached || fresh;
    }));
  }
});
