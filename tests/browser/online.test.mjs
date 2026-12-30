import { PASSWORD } from '../helpers/cloud.mjs';
import { PLAYER } from '../helpers/database.mjs';
import { backToShip, expect, findOption, onlineTest as test, openApp, openTab, playStop } from './fixtures.mjs';

const saved = (page) => expect(page.locator('#online-state')).toHaveText('Saved online');

async function signIn(page, { email = 'player@example.com', password = PASSWORD } = {}) {
  await openTab(page, 'Settings');
  await page.locator('#sign-in-open').click();
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.locator('#sign-in').click();
}

async function newDevice(browser, site) {
  const device = await browser.newContext();
  const page = await device.newPage();
  await openApp(page, site);
  return page;
}

// Plays the next stop, getting the first few questions wrong.
async function playNext(page, wrong = 0) {
  await openTab(page, 'Voyage');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await playStop(page, { right: (number) => number > wrong });
  await backToShip(page);
}

const reopen = async (page) => {
  await page.reload();
  await expect(page.locator('#question-count')).toContainText('questions loaded');
};

test('a stop on one device shows up on the other, both ways', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await playNext(page, 2);
  await signIn(page);
  await saved(page);

  const phone = await newDevice(browser, site);
  await signIn(phone);
  await expect(phone.locator('#last-stop')).toContainText('8 out of 10 right');
  await expect(phone.locator('#next-title')).toHaveText('Stop 2');
  await expect(phone.locator('#den-status')).toContainText('2 Hydra heads on the way');
  await saved(phone);

  await playNext(phone);
  await saved(phone);
  await reopen(page);
  await expect(page.locator('#next-title')).toHaveText('Stop 3');
});

test('a stop left halfway can be finished on the other device', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await openTab(page, 'Voyage');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  for (const number of [1, 2, 3]) {
    await expect(page.locator('#stop-count')).toHaveText(`Question ${number} of 10`);
    await page.locator('.option').nth(await findOption(page, true)).click();
    await page.locator('#continue').click();
  }
  await page.getByRole('button', { name: 'Leave' }).click();
  await saved(page);

  const phone = await newDevice(browser, site);
  await signIn(phone);
  await openTab(phone, 'Voyage');
  await phone.getByRole('button', { name: 'Carry on' }).click();
  await playStop(phone, { from: 4 });
  await backToShip(phone);
  await saved(phone);

  // The computer still offers the stop, but checks before opening it.
  await openTab(page, 'Voyage');
  await page.getByRole('button', { name: 'Carry on' }).click();
  await expect(page.locator('#home-news')).toContainText('played on another device');
  await expect(page.locator('#next-title')).toHaveText('Stop 2');
});

test('stops played offline go online later, and the first finish counts', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await saved(page);
  const phone = await newDevice(browser, site);
  await signIn(phone);
  await saved(phone);
  await expect(phone.locator('#next-title')).toHaveText('Stop 1');

  // Both play stop 1 with no connection. The computer finishes it first.
  cloud.down = true;
  await playNext(page);
  await expect(page.locator('#online-state')).toContainText("Can't save online at the moment.");
  await playNext(phone, 8);
  await expect(phone.locator('#last-stop')).toContainText('2 out of 10 right');

  // The one that finished second gets there first.
  cloud.down = false;
  await reopen(phone);
  await saved(phone);
  await reopen(page);
  await saved(page);
  await reopen(phone);
  for (const device of [page, phone]) {
    await expect(device.locator('#next-title')).toHaveText('Stop 2');
    await expect(device.locator('#den-status')).toContainText('8 Hydra heads on the way');
  }
});

test('the same question answered on two devices settles on one answer and one score', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await openTab(page, 'Voyage');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await page.getByRole('button', { name: 'Leave' }).click();
  await saved(page);
  const phone = await newDevice(browser, site);
  await signIn(phone);
  await openTab(phone, 'Voyage');
  await expect(phone.getByRole('button', { name: 'Carry on' })).toBeVisible();

  await phone.context().setOffline(true);
  await openTab(page, 'Voyage');
  await page.getByRole('button', { name: 'Carry on' }).click();
  await page.locator('.option').nth(await findOption(page, false)).click();
  await expect(page.locator('#verdict')).toContainText('Not this time');
  await openTab(phone, 'Voyage');
  await phone.getByRole('button', { name: 'Carry on' }).click();
  await playStop(phone);
  await expect(phone.locator('#result-score')).toContainText('10 out of 10 right');
  await backToShip(phone);

  // The wrong answer gets there first, so it stands.
  await page.getByRole('button', { name: 'Leave' }).click();
  await saved(page);
  await phone.context().setOffline(false);
  await reopen(phone);
  await saved(phone);
  await reopen(page);
  for (const device of [page, phone]) await expect(device.locator('#last-stop')).toContainText('9 out of 10 right');
});

test('deleting the app loses nothing once it is saved online', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await playNext(page);
  await saved(page);
  await page.context().close();

  const again = await newDevice(browser, site);
  await expect(again.locator('#next-title')).toHaveText('Stop 1');
  await signIn(again);
  await expect(again.locator('#next-title')).toHaveText('Stop 2');
});

test('two different voyages: the player chooses, and the old one can still be saved', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await playNext(page);
  await saved(page);

  const phone = await newDevice(browser, site);
  await phone.evaluate(async () => {
    const { openStore } = await import('./js/engine/store.js');
    await (await openStore()).setSetting('captain-name', 'Alex');
  });
  await playNext(phone, 8);
  await playNext(phone, 8);
  await signIn(phone);
  await expect(phone.locator('#voyage-choice')).toBeVisible();
  await expect(phone.locator('#voyage-online')).toContainText('1 stop finished');
  await expect(phone.locator('#voyage-here')).toContainText('2 stops finished');
  expect(await phone.locator('#voyage-choice').evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);

  // Backing out changes nothing.
  await phone.locator('#voyage-choice').getByRole('button', { name: 'Cancel' }).click();
  await expect(phone.locator('#next-title')).toHaveText('Stop 3');
  await phone.locator('#sign-in').click();
  await phone.getByRole('button', { name: 'Use the online voyage' }).click();
  await expect(phone.locator('#next-title')).toHaveText('Stop 2');
  await phone.evaluate(() => { navigator.canShare = undefined; });
  await openTab(phone, 'Settings');
  const [download] = await Promise.all([
    phone.waitForEvent('download'),
    phone.getByRole('button', { name: 'Save it as a file' }).click(),
  ]);
  expect(download.suggestedFilename()).toContain('odyssey-old-voyage');
  // The online voyage is untouched by the other one.
  const [{ count }] = await cloud.db.as(PLAYER, `select count(*)::int as count from odyssey.records where kind = 'stops'`);
  expect(count).toBe(1);
});

test("the captain's name stays on the device, and out of the online copy", async ({ page, site, cloud }) => {
  await openApp(page, site);
  const store = (task) => page.evaluate(`import('./js/engine/store.js').then(async ({ openStore }) => {
    const store = await openStore();
    return (${task})(store);
  })`);
  await store("(store) => store.setSetting('captain-name', 'Alex')");
  await signIn(page);
  await playNext(page);
  await saved(page);
  expect(JSON.stringify(await cloud.db.as(PLAYER, 'select * from odyssey.records'))).not.toContain('Alex');
  expect(await store("(store) => store.getSetting('captain-name')")).toBe('Alex');
});

test('two different voyages can be combined', async ({ page, browser, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await playNext(page, 1);
  await saved(page);
  const phone = await newDevice(browser, site);
  await playNext(phone, 8);
  await signIn(phone);
  await phone.getByRole('button', { name: 'Combine them' }).click();
  await saved(phone);
  await expect(phone.locator('#next-title')).toHaveText('Stop 2');
});

test('the wrong password, and a login for another app, are refused', async ({ page, site, cloud }) => {
  await openApp(page, site);
  await signIn(page, { password: 'wrong' });
  await expect(page.locator('#sign-in-error')).toContainText("isn't right");
  await page.getByLabel('Email').fill('outsider@example.com');
  await page.getByLabel('Password').fill(PASSWORD);
  await page.locator('#sign-in').click();
  await expect(page.locator('#sign-in-error')).toContainText("isn't set up for this game");
  await expect(page.locator('#next-title')).toHaveText('Stop 1');
});

test('the sign-in renews itself, and asks again if it was ended', async ({ page, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await saved(page);
  cloud.endPasses();
  await playNext(page);
  await saved(page);
  cloud.endSessions();
  await reopen(page);
  await expect(page.locator('#online-state')).toContainText('has been signed out');
  await playNext(page);
  // The same login carries on without any questions.
  await signIn(page);
  await saved(page);
  const [{ count }] = await cloud.db.as(PLAYER, `select count(*)::int as count from odyssey.records where kind = 'answers'`);
  expect(count).toBe(20);
});

test('a slow connection never holds up a stop for long', async ({ page, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await saved(page);
  cloud.delay = 10_000;
  await openTab(page, 'Voyage');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(page.locator('#stop-count')).toHaveText('Question 1 of 10', { timeout: 4500 });
});

test('signing out keeps the voyage on the device', async ({ page, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await saved(page);
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.locator('#sign-in-open')).toBeVisible();
  const { calls } = cloud;
  await playNext(page);
  await expect(page.locator('#next-title')).toHaveText('Stop 2');
  expect(cloud.calls).toBe(calls);
});

test('backups never include the sign-in', async ({ page, site, cloud }) => {
  await openApp(page, site);
  await signIn(page);
  await saved(page);
  const text = await page.evaluate(async () => {
    const { openStore } = await import('./js/engine/store.js');
    return JSON.stringify(await (await openStore()).allRecords());
  });
  expect(text).not.toContain('renewal-');
});
