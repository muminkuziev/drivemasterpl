/* DriveMaster AI service worker (scope /app/). Bump VERSION to drop old caches. */
const VERSION = 'dm-v2';
const SHELL = `${VERSION}-shell`;
const RUNTIME = `${VERSION}-runtime`;
const MEDIA = `${VERSION}-media`;
const SHELL_URLS = ['/app/', '/app/manifest.webmanifest', '/app/icons/icon-192.png', '/app/icons/icon-512.png'];
const MEDIA_MAX = 400;

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(SHELL_URLS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function networkFirst(req, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res.ok && res.status === 200) cache.put(fallbackUrl || req, res.clone());
    return res;
  } catch (e) {
    const hit = (await cache.match(fallbackUrl || req)) || (fallbackUrl ? await caches.match('/app/') : undefined);
    if (hit) return hit;
    throw e;
  }
}

async function cacheFirst(req, cacheName, max) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok && res.status === 200) {
    cache.put(req, res.clone());
    if (max) cache.keys().then((keys) => { if (keys.length > max) cache.delete(keys[0]); });
  }
  return res;
}

const isImage = (p) => /\.(png|jpe?g|webp|gif|svg)$/i.test(p);

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const p = url.pathname;

  // App pages: fresh when online, last copy when offline.
  if (req.mode === 'navigate' && p.startsWith('/app')) {
    event.respondWith(networkFirst(req, SHELL, '/app/'));
    return;
  }
  // Hashed build files and icons never change.
  if (p.startsWith('/app/assets/') || p.startsWith('/app/icons/') || p.startsWith('/fonts/')) {
    event.respondWith(cacheFirst(req, SHELL));
    return;
  }
  // Road-sign pictures and question images: keep for offline (videos are not cached).
  if ((p.startsWith('/media/') || p.startsWith('/api/media/')) && isImage(p)) {
    event.respondWith(cacheFirst(req, MEDIA, MEDIA_MAX));
    return;
  }
  // Content lists: online first, offline from the last copy.
  if (/^\/api\/(road-signs|theory\/categories|word-centers)/.test(p)) {
    event.respondWith(networkFirst(req, RUNTIME));
  }
});
