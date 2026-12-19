/* Sokeri Kids service worker. Classic script: cache-first, offline navigation fallback to index.html. */
importScripts('./precache-manifest.js');

const VERSION = self.__PRECACHE_VERSION || 'dev';
const CACHE_NAME = 'sokerikids-' + VERSION;
const PRECACHE_FILES = self.__PRECACHE_FILES || [];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_FILES.map((file) => './' + file)))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.indexOf('sokerikids-') === 0 && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => cache.match(request, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      if (request.mode === 'navigate') {
        return cache.match('./index.html').then((page) => page || fetch(request));
      }
      return fetch(request);
    })).catch(() => (request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
