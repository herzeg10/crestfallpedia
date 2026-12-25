/* Crestfallpedia senza rete: il testo sempre aggiornato quando c'è la rete, l'ultima copia quando non c'è */
const C = 'crestfallpedia-1';
const BASE = ['./', 'manifest.webmanifest', 'fonts/im-fell-english-latin-400-normal.woff2', 'fonts/im-fell-english-latin-400-italic.woff2', 'fonts/source-sans-3-latin-400-normal.woff2', 'fonts/source-sans-3-latin-400-italic.woff2', 'fonts/source-sans-3-latin-600-normal.woff2', 'fonts/source-sans-3-latin-700-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('crestfallpedia-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put('./', y)); } return x; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(m => {
    const f = fetch(r).then(x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put(r, y)); } return x; });
    if (m) { f.catch(() => {}); return m; }
    return f;
  }));
});
