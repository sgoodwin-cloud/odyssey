import { backToShip, expect, openApp, playStop, startStop, test } from './fixtures.mjs';

test('a first visit loads the questions and offers no update', async ({ page, site }) => {
  await openApp(page, site);
  await expect(page.locator('#question-count')).toHaveText(/^\d+ questions loaded$/);
  await expect(page.locator('#update-bar')).toBeHidden();
  await page.getByRole('button', { name: 'Check for update' }).click();
  await expect(page.locator('#update-status')).toHaveText("You're up to date.");
});

test('works offline after the first visit', async ({ page, context, site }) => {
  await openApp(page, site);
  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Start', exact: true })).toBeVisible();
  await expect(page.locator('#question-count')).toHaveText(/^\d+ questions loaded$/);
  await page.getByRole('button', { name: 'Check for update' }).click();
  await expect(page.locator('#update-status')).toContainText("Can't check");
});

test('updates when asked, keeping saved data and other apps\' files', async ({ page, site }) => {
  await startStop(page, site);
  await playStop(page);
  await backToShip(page);
  await page.evaluate(() => caches.open('another-app-v1'));

  site.version = '99.0.0';
  await page.getByRole('button', { name: 'Check for update' }).click();
  await expect(page.locator('#update-bar')).toBeVisible();
  await expect(page.locator('#version')).not.toHaveText('Version 99.0.0');

  await page.getByRole('button', { name: 'Update', exact: true }).click();
  await expect(page.locator('#version')).toHaveText('Version 99.0.0');
  await expect(page.locator('#update-bar')).toBeHidden();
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
    await page.getByRole('button', { name: 'Topics' }).click();
    await expect(page.locator('#topic-list li')).toHaveCount(5);
    expect(await fits()).toBe(true);
    await page.getByRole('button', { name: 'Voyage' }).click();
    await page.getByRole('button', { name: 'Start', exact: true }).click();
    await expect(page.locator('#question')).toBeVisible();
    expect(await fits()).toBe(true);
  });
}
