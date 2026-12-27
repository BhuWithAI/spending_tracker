// Keeps a copy of the app on the device so it opens without internet. It never stores entries or Google's answers.
const CACHE = 'spending-tracker-d18765c28dd1';
const FILES = ['./', './privacy.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('spending-tracker-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url), app = new URL('./', location).pathname;
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const home = url.pathname === app || url.pathname === app + 'index.html';
  e.respondWith(caches.open(CACHE).then((c) => c.match(home ? './' : e.request)).then((hit) => hit ?? fetch(e.request)));
});
