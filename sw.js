// Saves Nimbus's whole site on the visitor's device, so it opens with no internet after the first visit.
// Uses the newest version when online, and the saved copy when offline or when the connection is very slow.
const PREFIX = 'nimbus-site-';
const CACHE = PREFIX + '146749f2';
const FILES = [
  './',
  'index.html',
  'style.css?v=5',
  'sky.js?v=3',
  'script.js?v=5',
  'manifest.webmanifest',
  'fonts/lilita-one.woff2',
  'fonts/nunito.woff2',
  'Nimbus%20Tailed%20Corgi%20Media%20Kit.pdf',
  'images/app-icon-180.png',
  'images/app-icon-192.png',
  'images/app-icon-512.png',
  'images/farm-to-pet.webp',
  'images/favicon.png',
  'images/nimbus-1-small.webp',
  'images/nimbus-1.webp',
  'images/nimbus-2-small.webp',
  'images/nimbus-2.webp',
  'images/nimbus-3-small.webp',
  'images/nimbus-3.webp',
  'images/nimbus-4-small.webp',
  'images/nimbus-4.webp',
  'images/nimbus-5-small.webp',
  'images/nimbus-5.webp',
  'images/nimbus-6-small.webp',
  'images/nimbus-6.webp',
  'images/nimbus-7-small.webp',
  'images/nimbus-7.webp',
  'images/pethroom.webp',
  'images/roots-pet.webp',
  'images/video-9Mcjq9feR-I.webp',
  'images/video-Bfi1in9_gc8.webp',
  'images/video-DVfza7zIIjE.webp',
  'images/video-Gddy5QYYixU.webp',
  'images/video-IAgixpd7dLQ.webp',
  'images/video-UGh3SpsBUmA.webp',
  'images/video-aF7cpSCubO4.webp',
  'images/video-dQJIvF7fllo.webp',
  'images/video-jKCf96m6FB0.webp',
  'images/video-oibGxkFTKi0.webp',
  'images/video-qcdSpXsdTyE.webp',
];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {}); }
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true });
    if (!saved) return fresh;
    const slow = new Promise(done => setTimeout(() => done(saved), 3000));
    return Promise.race([fresh.catch(() => saved), slow]);
  })());
});
