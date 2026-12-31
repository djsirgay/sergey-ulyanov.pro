// Keep each release atomic. Bump the shell version when changing its files.
const prefix = 'a-new-breath-shell-';
const version = prefix + 'monthly30a';
const base = self.registration.scope;
const files = [
  './', 'star.svg', 'manifest.webmanifest',
  'compass.svg', 'compass-16.png', 'compass-32.png',
  'icon-180.png?v=compass1', 'icon-192.png?v=compass1',
  'icon-512.png?v=compass1', 'icon-maskable.png?v=compass1',
  'gift.css?v=touch27g', 'landscape.js?v=lake27c', 'season.js?v=nov36a', 'story.js?v=nov36a',
  'soundscape.js?v=sleep1', 'card.js?v=shores26c', 'future-copy.js?v=shores26c', 'letters.js?v=calm27c',
  'gift.js?v=touch12a', 'install.js?v=dome1', 'library.css?v=home27b',
  'library-copy.js?v=home27b', 'install-guide.js?v=home27b', 'journeys.js?v=shores26c', 'streams.js?v=shores26c',
  'sanctuary.js?v=calm27c', 'library.js?v=home27b',
  'privacy.js?v=shores26c','privacy.css?v=lake27c','contact.css?v=letters27a','support-copy.js?v=monthly30a','support.js?v=monthly30a','contact.js?v=quick27a',
  'year/index.html', 'year/journal.css?v=calm27c', 'year/strings.js?v=nov36a', 'year/journal.js?v=nov36a'
].map(path => new URL(path, base).href);
// Only the covers actually viewed on this device, never the full decade of books.
const coverPath=/^year\/(?:editions\/(?:202[7-9]|203[0-6])\/)?(?:en|ru|it|es|tr|be|uk|lt|lv|et|pl|ro)\.jpg$/;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version);
    await cache.addAll(files.map(url => new Request(url, {
      cache: 'reload', credentials: 'omit', redirect: 'error'
    })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== version);
    await Promise.all(old.map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(base)) return;
  // Only the static shell: no user queries, letters, video, external media or unrelated pages.
  let key = request.url;
  const cover = coverPath.test(key.slice(base.length));
  if (request.mode === 'navigate') {
    const page = key.split(/[?#]/, 1)[0];
    if (page === base || page === base + 'index.html') key = base;
    else if (page === base + 'year/' || page === base + 'year/index.html') key = base + 'year/index.html';
    else return;
  } else if (!files.includes(key) && !cover) return;
  event.respondWith((async () => {
    const cached = await caches.match(key, {cacheName: version}).catch(() => null);
    if (cached) return cached;
    const response = await fetch(request);
    if (cover && response.status === 200 && !response.redirected &&
        response.headers.get('content-type')?.startsWith('image/jpeg')) {
      try {
        const cache = await caches.open(version);
        await cache.put(key, response.clone());
      } catch { /* A full cache must not prevent viewing the cover. */ }
    }
    return response;
  })());
});

self.addEventListener('message', event => {
  const port = event.ports[0];
  if (event.data !== 'breath:ready' || !port) return;
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(version);
      const saved = new Set((await cache.keys()).map(entry => entry.url));
      port.postMessage(files.every(url => saved.has(url)));
    } catch {
      port.postMessage(false);
    }
  })());
});
