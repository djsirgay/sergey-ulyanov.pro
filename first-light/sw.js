// Keep each release atomic. Bump the shell version when changing its files.
const prefix = 'a-new-breath-shell-';
const version = prefix + 'return27a';
const base = self.registration.scope;
const files = [
  './', 'star.svg', 'manifest.webmanifest',
  'compass.svg', 'compass-16.png', 'compass-32.png',
  'icon-180.png?v=compass1', 'icon-192.png?v=compass1',
  'icon-512.png?v=compass1', 'icon-maskable.png?v=compass1',
  'gift.css?v=heart27a', 'landscape.js?v=shore1', 'story.js?v=shores26c',
  'soundscape.js?v=sleep1', 'card.js?v=shores26c', 'future-copy.js?v=shores26c', 'letters.js?v=return27a',
  'gift.js?v=return27a', 'install.js?v=dome1', 'library.css?v=voices1',
  'library-copy.js?v=shores26c', 'journeys.js?v=shores26c', 'streams.js?v=shores26c',
  'sanctuary.js?v=dome1', 'library.js?v=return27a',
  'privacy.js?v=shores26c','privacy.css?v=shores26c','contact.css?v=letters27a','support-copy.js?v=heart27a','support.js?v=heart27a','contact.js?v=heart27a',
  'year/index.html', 'year/journal.css?v=shores26c', 'year/strings.js?v=shores26c', 'year/journal.js?v=langs27a',
  ...['en','ru','it','es','tr','be','uk','lt','lv','et','pl','ro'].map(lang=>'year/'+lang+'.jpg')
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
    if (page === base || page === base + 'index.html') key = base;
    else if (page === base + 'year/' || page === base + 'year/index.html') key = base + 'year/index.html';
    else return;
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
