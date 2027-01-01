// Mude o número da versão sempre que alterar algum arquivo do app
const CACHE = 'maparota-v3';
const ESSENCIAIS = [
  './',
  './index.html',
  './manifest.json',
  'https://cdn.jsdelivr.net/npm/piexifjs@1.0.4/piexif.js',
  'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'
];
const ICONES = ['./map.png', './map-192.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await cache.addAll(ESSENCIAIS);
    await Promise.allSettled(ICONES.map(url => cache.add(url)));
    await self.skipWaiting();
  }));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('maparota-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.open(CACHE)
    .then(cache => cache.match(event.request))
    .then(salvo => salvo || fetch(event.request)));
});

