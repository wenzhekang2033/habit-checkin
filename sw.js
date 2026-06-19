// sw.js - Service Worker for offline support & PWA install
self.addEventListener('install', function(e) {
  self.skipWaiting();
  e.waitUntil(caches.open('habit').then(function(c) {
    return c.addAll(['./', './manifest.json', './icon-192.png']);
  }));
});
self.addEventListener('activate', function(e) {
  e.waitUntil(clients.claim());
});
self.addEventListener('fetch', function(e) {
  e.respondWith(caches.match(e.request).then(function(r) {
    return r || fetch(e.request);
  }));
});
