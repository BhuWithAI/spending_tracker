// Keeps a copy of the app on the device so it opens without internet. It never stores entries or Google's answers.
const CACHE = 'spending-tracker-bfa0a845e1ca';
const FILES = ['./', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('spending-tracker-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request)).then((hit) => hit ?? fetch(e.request)));
});
