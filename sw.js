// Service worker: permite abrir o app sem internet (cache das telas)
const CACHE = 's360-v12';
const FILES = ['./', 'index.html', 'termos.html', 'manifest.webmanifest', 'icon.svg', 'lib/qrcode.js', 'lib/html5-qrcode.min.js', 'lib/supabase.js',
  'assets/fonts/alfa-slab-one-400-latin.woff2', 'assets/fonts/barlow-500-latin.woff2', 'assets/fonts/barlow-700-latin.woff2', 'assets/fonts/barlow-800-latin.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; })
      .catch(() => caches.match(e.request))
  );
});
