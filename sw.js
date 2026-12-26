/* Keeps a copy of the piano on the device so it opens with no signal.
   Each opening with a connection refreshes that copy in the background,
   so changes show from the opening after. There is no version to bump. */
const CACHE = 'gems-piano';
const FILES = [
  'index.html', 'manifest.webmanifest',
  'fonts/figtree.woff2', 'fonts/gloock.woff2',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
];
// All or nothing: if any file fails to download, the old copy stays in use.
const store = () => caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' }))));

self.addEventListener('install', e => e.waitUntil(store().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(page ? 'index.html' : e.request, { ignoreSearch: true }))
    .then(hit => hit || fetch(e.request)));
  if (page) e.waitUntil(store().catch(() => {}));   // also refills the copy if the browser or another app cleared it
});
