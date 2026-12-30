import { expect, openApp, openTab, test } from './fixtures.mjs';

test('the captain is named once, and the name can be changed', async ({ page, site }) => {
  await page.goto(site.url);
  await expect(page.locator('#naming')).toBeVisible();
  await expect(page.locator('#tabs')).toBeHidden();
  await expect(page.locator('#title')).toHaveText('Odyssey');
  await page.locator('#captain-name').fill('   ');
  await page.getByRole('button', { name: 'Set sail' }).click();
  await expect(page.locator('#naming-error')).toContainText('Type a name');
  await page.locator('#captain-name').fill('a'.repeat(25));
  await page.locator('#captain-name').press('Enter');
  await expect(page.locator('#naming-error')).toContainText('up to 24 letters');
  await page.locator('#captain-name').fill('  Robin ');
  await page.locator('#captain-name').press('Enter');
  await expect(page.locator('#title')).toHaveText("Robin's Odyssey");
  await expect(page.locator('#next-stop')).toBeVisible();

  await page.reload();
  await expect(page.locator('#next-stop')).toBeVisible();
  await expect(page.locator('#naming')).toBeHidden();
  await openTab(page, 'Settings');
  await page.locator('#new-name').fill('Sam');
  await page.getByRole('button', { name: 'Change name' }).click();
  await expect(page.locator('#rename-status')).toHaveText('Name changed.');
  await page.reload();
  await expect(page).toHaveTitle("Sam's Odyssey");
});

test('the longest name fits on a small phone', async ({ page, site }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await openApp(page, site);
  await openTab(page, 'Settings');
  await page.locator('#new-name').fill('W'.repeat(24));
  await page.getByRole('button', { name: 'Change name' }).click();
  await expect(page.locator('#title')).toContainText('WWW');
  expect(await page.locator('.bar').evaluate((bar) => bar.scrollWidth <= bar.clientWidth)).toBe(true);
});

test('a name is only ever shown as text, and stays out of backups and the online queue', async ({ page, site }) => {
  await openApp(page, site);
  await openTab(page, 'Settings');
  await page.locator('#new-name').fill('<b>Robin</b>');
  await page.getByRole('button', { name: 'Change name' }).click();
  await expect(page.locator('#title')).toHaveText("<b>Robin</b>'s Odyssey");
  const { backup, waiting } = await page.evaluate(async () => {
    const { openStore } = await import('./js/engine/store.js');
    const { createBackup } = await import('./js/engine/backup.js');
    const store = await openStore();
    return { backup: createBackup(await store.allRecords()), waiting: await store.waitingCount() };
  });
  expect(backup).not.toContain('Robin');
  expect(waiting).toBe(0);
});
