// Keep each release atomic. Bump the shell version when changing its files.
const prefix = 'a-new-breath-shell-';
const version = prefix + 'paper12b';
const base = self.registration.scope;
const files = [
  './', 'star.svg', 'manifest.webmanifest',
  'compass.svg', 'compass-16.png', 'compass-32.png',
  'icon-180.png?v=compass1', 'icon-192.png?v=compass1',
  'icon-512.png?v=compass1', 'icon-maskable.png?v=compass1',
  'gift.css?v=paper12b', 'landscape.js?v=shore1', 'story.js?v=paper12b',
  'soundscape.js?v=sleep1', 'card.js?v=paper12b', 'letters.js?v=paper12b',
  'gift.js?v=paper12b', 'install.js?v=dome1', 'library.css?v=voices1',
  'library-copy.js?v=paper12b', 'journeys.js?v=paper12b', 'streams.js?v=paper12b',
  'sanctuary.js?v=dome1', 'library.js?v=paper12b',
  'privacy.js?v=paper12b','privacy.css?v=paper12b','contact.css?v=paper12b','contact.js?v=paper12b',
  'year/index.html', 'year/journal.css?v=paper12b', 'year/strings.js?v=paper12b', 'year/journal.js?v=paper12b',
  ...['en','ru','it','es','tr','be','uk','lt','lv','et','pl','ro'].map(lang=>'year/2026-27/'+lang+'.jpg')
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
