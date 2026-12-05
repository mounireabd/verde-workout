const CACHE = 'verde-workout-v5';
const FILES = [
  './', './app.js?v=5', './workout.js?v=5', './style.css?v=5',
  './hero.webp', './manifest.webmanifest', './icon-192.png', './icon-512.png'
];
const ASSETS = new Set(FILES.slice(1).map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('verde-workout-') && key !== CACHE)
      .map(key => caches.delete(key))
  )));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('./', {cacheName: CACHE})));
  } else if (ASSETS.has(request.url)) {
    event.respondWith(caches.match(request, {cacheName: CACHE}).then(hit => hit || fetch(request)));
  }
});
