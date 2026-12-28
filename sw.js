/* DCESD1 Sim Monitor offline cache */
importScripts('js/version.js');
const V = 'dcesd1sim-' + self.KFD_VERSION;
const FILES = ['./', 'index.html', 'js/app.js', 'js/ecg.js', 'js/extras.js', 'js/version.js', 'js/student.js', 'js/channels.js', 'js/keys15.js', 'scenarios/practice.js', 'js/practice.js', 'js/study.js', 'js/proto-titles.js', 'js/proto.js', 'js/teach.js', 'scenarios/all.js', 'vendor/peerjs.min.js', 'manifest.webmanifest',
  'manifest.webmanifest?v=2', 'icons/dcsim-48.png', 'icons/dcsim-96.png', 'icons/dcsim-144.png', 'icons/dcsim-192.png', 'icons/dcsim-256.png', 'icons/dcsim-512.png', 'icons/dcsim-apple-180.png', 'icons/dcsim-fav-32.png', 'icons/dcsim-fav-64.png', 'icons/dcesd1-logo.png', 'icons/dcesd1-patch-hd.png', 'icons/dcsim-maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => {
    const net = fetch(e.request).then(res => { if (res && res.ok) caches.open(V).then(c => c.put(e.request, res.clone())); return res; }).catch(() => r);
    return r || net;
  }));
});
