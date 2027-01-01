// Keeps a copy of the app on the device so it works offline.
// Raise VERSION here and in js/version.js on every release.
const VERSION = '0.6.0';

// Other apps can share this web address, so only touch caches with this prefix.
const PREFIX = 'odyssey-';
const CACHE = PREFIX + VERSION;

const FILES = [
  'index.html',
  'manifest.webmanifest',
  'cards/ariadne.webp',
  'cards/athena.webp',
  'cards/cerberus.webp',
  'cards/hades.webp',
  'cards/hera.webp',
  'cards/hermes.webp',
  'cards/hydra.webp',
  'cards/minotaur.webp',
  'cards/poseidon.webp',
  'cards/theseus.webp',
  'cards/zeus.webp',
  'css/app.css',
  'css/theme.css',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/ship.svg',
  'js/app.js',
  'js/backup.js',
  'js/captain.js',
  'js/cards.js',
  'js/element.js',
  'js/engine/answers.js',
  'js/engine/backup.js',
  'js/engine/dates.js',
  'js/engine/form.js',
  'js/engine/names.js',
  'js/engine/pick.js',
  'js/engine/rematches.js',
  'js/engine/route.js',
  'js/engine/stop.js',
  'js/engine/store.js',
  'js/engine/voyages.js',
  'js/game.js',
  'js/install.js',
  'js/online-config.js',
  'js/online.js',
  'js/packs.js',
  'js/stop.js',
  'js/sync.js',
  'js/tabs.js',
  'js/theme/cards.js',
  'js/theme/greek.js',
  'js/topics.js',
  'js/update.js',
  'js/version.js',
  'packs/gods-level-1.json',
  'packs/gods-level-2.json',
  'packs/gods-level-3.json',
  'packs/gods-level-4.json',
  'packs/heroes-level-1.json',
  'packs/heroes-level-2.json',
  'packs/heroes-level-3.json',
  'packs/heroes-level-4.json',
  'packs/index.json',
  'packs/monsters-level-1.json',
  'packs/monsters-level-2.json',
  'packs/monsters-level-3.json',
  'packs/monsters-level-4.json',
  'packs/space-level-1.json',
  'packs/space-level-2.json',
  'packs/space-level-3.json',
  'packs/tales-level-1.json',
  'packs/tales-level-2.json',
  'packs/tales-level-3.json',
  'packs/tales-level-4.json',
];

const scope = self.registration.scope;
const home = new URL('index.html', scope).href;

async function saveFiles() {
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map(async (file) => {
    // The version in the address avoids GitHub Pages handing over an old copy.
    const response = await fetch(new URL(`${file}?v=${VERSION}`, scope), { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not save ${file}: ${response.status}`);
    await cache.put(new URL(file, scope).href, response);
  }));
}

async function removeOldCopies() {
  const names = await caches.keys();
  const old = names.filter((name) => name.startsWith(PREFIX) && name !== CACHE);
  await Promise.all(old.map((name) => caches.delete(name)));
}

async function respond(request) {
  const cache = await caches.open(CACHE);
  const isHome = request.url.split(/[?#]/)[0] === scope;
  const saved = await cache.match(isHome ? home : request, { ignoreSearch: true });
  return saved ?? fetch(request);
}

self.addEventListener('install', (event) => event.waitUntil(saveFiles()));

self.addEventListener('activate', (event) => {
  event.waitUntil(removeOldCopies().then(() => self.clients.claim()));
});

self.addEventListener('message', (event) => {
  if (event.data === 'use-new-version') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method === 'GET' && request.url.startsWith(scope)) {
    event.respondWith(respond(request));
  }
});
