import { backToShip, expect, openApp, openTab, playStop, startStop, test } from './fixtures.mjs';

test('a first visit loads the questions and offers no update', async ({ page, site }) => {
  await openApp(page, site);
  await expect(page.locator('#question-count')).toHaveText(/^\d+ questions loaded$/);
  await expect(page.locator('#update-bar')).toBeHidden();
  await openTab(page, 'Settings');
  await page.getByRole('button', { name: 'Check for update' }).click();
  await expect(page.locator('#update-status')).toHaveText("You're up to date.");
});

test('works offline after the first visit', async ({ page, context, site }) => {
  await openApp(page, site);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Start', exact: true })).toBeVisible();
  await expect(page.locator('#question-count')).toHaveText(/^\d+ questions loaded$/);
  await openTab(page, 'Settings');
  await page.getByRole('button', { name: 'Check for update' }).click();
  await expect(page.locator('#update-status')).toContainText("Can't check");
});

test('updates when asked, keeping saved data and other apps\' files', async ({ page, site }) => {
  await startStop(page, site);
  await playStop(page);
  await backToShip(page);
  await page.evaluate(() => caches.open('another-app-v1'));

  site.version = '99.0.0';
  await openTab(page, 'Settings');
  await page.getByRole('button', { name: 'Check for update' }).click();
  await expect(page.locator('#update-bar')).toBeVisible();
  await expect(page.locator('#version')).not.toHaveText('Version 99.0.0');

  await page.getByRole('button', { name: 'Update', exact: true }).click();
  await expect(page.locator('#version')).toHaveText('Version 99.0.0');
  await expect(page.locator('#update-bar')).toBeHidden();
  await expect(page.locator('#title')).toHaveText("Robin's Odyssey");
  await expect(page.locator('#next-title')).toHaveText('Stop 2');
  await expect
    .poll(() => page.evaluate(async () => (await caches.keys()).sort()))
    .toEqual(['another-app-v1', 'odyssey-99.0.0']);
});

for (const [device, width, height] of [['small phone', 320, 568], ['tablet', 820, 1180], ['computer', 1440, 900]]) {
  test(`nothing runs off the side of a ${device}`, async ({ page, site }) => {
    await page.setViewportSize({ width, height });
    await openApp(page, site);
    const fits = () => page.evaluate(() => {
      const content = document.querySelector('.content');
      return content.scrollWidth <= content.clientWidth;
    });
    expect(await fits()).toBe(true);
    await openTab(page, 'Cards');
    await expect(page.locator('.myth-card')).toHaveCount(12);
    expect(await fits()).toBe(true);
    await openTab(page, 'Topics');
    await expect(page.locator('#topic-list li')).toHaveCount(4);
    expect(await fits()).toBe(true);
    await openTab(page, 'Settings');
    expect(await fits()).toBe(true);
    await openTab(page, 'Voyage');
    await page.getByRole('button', { name: 'Start', exact: true }).click();
    await expect(page.locator('#question')).toBeVisible();
    expect(await fits()).toBe(true);
  });
}

test('settings still work if the questions will not load', async ({ page, site }) => {
  await openApp(page, site);
  await page.evaluate(async () => {
    const [name] = await caches.keys();
    await (await caches.open(name)).put(new URL('packs/index.json', location.href).href, new Response('broken'));
  });
  await page.reload();
  await expect(page.locator('#load-error')).toBeVisible();
  await openTab(page, 'Settings');
  await expect(page.getByRole('button', { name: 'Check for update' })).toBeVisible();
});
