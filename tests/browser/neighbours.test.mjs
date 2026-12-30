// Up the Leagues shares this web address, so it shares the browser's storage too.
import { backToShip, expect, openApp, openTab, playStop, startStop, test } from './fixtures.mjs';

const lookAtNeighbour = (page) => page.evaluate(async () => {
  const database = await new Promise((resolve, reject) => {
    const request = indexedDB.open('up-the-leagues');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const all = (name) => new Promise((resolve, reject) => {
    const request = database.transaction(name).objectStore(name).getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  const found = { version: database.version, records: {} };
  for (const name of database.objectStoreNames) found.records[name] = await all(name);
  database.close();
  const cache = await caches.open('up-the-leagues-0.13.0');
  found.files = (await cache.keys()).map(({ url }) => new URL(url).pathname);
  return found;
});

test('Up the Leagues progress and files are left alone', async ({ page, site }) => {
  await page.goto(`${site.url}icons/ship.svg`);
  await page.evaluate(async () => {
    await new Promise((resolve, reject) => {
      const request = indexedDB.open('up-the-leagues', 4);
      request.onerror = reject;
      request.onupgradeneeded = () => {
        for (const name of ['answers', 'matches', 'seasons']) request.result.createObjectStore(name, { keyPath: 'id' });
        const settings = request.result.createObjectStore('settings', { keyPath: 'key' });
        settings.add({ key: 'club-name', value: 'Quayside Town', updatedAt: 1 });
        request.transaction.objectStore('answers').add({ id: 'a', correct: true });
      };
      request.onsuccess = () => { request.result.close(); resolve(); };
    });
    await (await caches.open('up-the-leagues-0.13.0')).put('/up-the-leagues/index.html', new Response('Theirs'));
  });
  const before = await lookAtNeighbour(page);

  await startStop(page, site);
  await playStop(page, { right: (number) => number > 2 });
  await backToShip(page);
  site.version = '99.0.0';
  await openTab(page, 'Settings');
  await page.getByRole('button', { name: 'Check for update' }).click();
  await page.getByRole('button', { name: 'Update', exact: true }).click();
  await expect(page.locator('#version')).toHaveText('Version 99.0.0');

  expect(await lookAtNeighbour(page)).toEqual(before);
  const names = await page.evaluate(async () => (await indexedDB.databases()).map(({ name }) => name).sort());
  expect(names).toEqual(['odyssey', 'up-the-leagues']);
});

test('nothing goes to the online copy while it is switched off', async ({ page, site }) => {
  const elsewhere = [];
  page.on('request', (request) => {
    if (!request.url().startsWith(site.url)) elsewhere.push(request.url());
  });
  await startStop(page, site);
  await playStop(page);
  await backToShip(page);
  await page.reload();
  await openApp(page, site);
  await expect(page.locator('#online')).toBeHidden();
  expect(elsewhere).toEqual([]);
});
