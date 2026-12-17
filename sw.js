// Caches only the app shell (page, icons). Budget numbers are never cached; they load live.
const CACHE = '3pd-budget-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'apple-touch-icon.png?v=2', 'icon-192.png?v=2', 'icon-512.png?v=2', 'favicon.png?v=2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('3pd-budget-') && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return; // never touch Google traffic
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
