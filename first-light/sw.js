// Keep each release atomic. Bump the shell version when changing its files.
const prefix = 'a-new-breath-shell-';
const version = prefix + 'letter1';
const base = self.registration.scope;
const files = [
  './', 'star.svg', 'manifest.webmanifest',
  'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable.png',
  'gift.css?v=letter1', 'landscape.js?v=shore1', 'story.js?v=uk1',
  'soundscape.js?v=sleep1', 'card.js?v=uk1', 'letters.js?v=uk1',
  'gift.js?v=letter1', 'install.js?v=dome1', 'library.css?v=dome1',
  'library-copy.js?v=dome1', 'journeys.js?v=dome1', 'streams.js?v=dome1',
  'sanctuary.js?v=dome1', 'library.js?v=dome1'
].map(path => new URL(path, base).href);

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
  if (request.mode === 'navigate') {
    const page = key.split(/[?#]/, 1)[0];
    if (page !== base && page !== base + 'index.html') return;
    key = base;
  } else if (!files.includes(key)) return;
  event.respondWith((async () => {
    const cached = await caches.match(key, {cacheName: version}).catch(() => null);
    return cached || fetch(request);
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
