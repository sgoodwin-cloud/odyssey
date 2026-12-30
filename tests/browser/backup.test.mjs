import { readFile } from 'node:fs/promises';
import { backToShip, expect, findOption, startStop, openApp, openTab, playStop, test } from './fixtures.mjs';

async function saveBackup(page) {
  await openTab(page, 'Settings');
  // Playwright's phone can't open the iPhone share sheet, so use a download.
  await page.evaluate(() => { navigator.canShare = undefined; });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Save a backup' }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(/^odyssey-backup-\d{4}-\d\d-\d\d\.json$/);
  await expect(page.locator('#backup-status')).toContainText('Backup saved');
  return readFile(await download.path());
}

const loadBackup = (page, buffer) => page.locator('#backup-file')
  .setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer });

test('a backup moves everything to another device, and loading it twice is harmless', async ({ page, browser, site }) => {
  await startStop(page, site);
  await playStop(page, { right: (number) => number > 2 });
  await backToShip(page);
  // Leave the second stop after one answer.
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(page.locator('#stop-count')).toHaveText('Question 1 of 10');
  await page.locator('.option').nth(await findOption(page, true)).click();
  await page.locator('#continue').click();
  await page.getByRole('button', { name: 'Leave' }).click();
  const backup = await saveBackup(page);

  const device = await browser.newContext();
  const other = await device.newPage();
  await openApp(other, site);
  await loadBackup(other, backup);
  await expect(other.locator('#backup-status')).toHaveText('Backup loaded. 11 new answers added.');
  await expect(other.locator('#last-stop')).toContainText('8 out of 10 right');
  await expect(other.locator('#den-status')).toContainText('2 Hydra heads on the way');

  await loadBackup(other, backup);
  await expect(other.locator('#backup-status')).toHaveText('Backup loaded. There were no new answers in it.');
  await other.reload();
  await other.getByRole('button', { name: 'Carry on' }).click();
  await expect(other.locator('#stop-count')).toHaveText('Question 2 of 10');
  await device.close();
});

test('a bad file is refused and changes nothing', async ({ page, site }) => {
  await startStop(page, site);
  await page.getByRole('button', { name: 'Leave' }).click();
  await loadBackup(page, Buffer.from('{"holiday":"photos"}'));
  await openTab(page, 'Settings');
  await expect(page.locator('#backup-status')).toContainText("isn't an Odyssey backup");
  await openTab(page, 'Voyage');
  await expect(page.getByRole('button', { name: 'Carry on' })).toBeVisible();
});

test('the backup reminder appears after a week and goes once saved', async ({ page, site }) => {
  await page.clock.setFixedTime(new Date('2026-12-23T18:00:00'));
  await startStop(page, site);
  await page.locator('.option').first().click();
  await expect(page.locator('#feedback')).toBeVisible();
  await page.getByRole('button', { name: 'Leave' }).click();
  await expect(page.locator('#backup-due')).toBeHidden();
  await page.clock.setFixedTime(new Date('2026-12-30T18:00:00'));
  await page.reload();
  await expect(page.locator('#backup-due')).toBeVisible();
  await saveBackup(page);
  await expect(page.locator('#backup-due')).toBeHidden();
});
