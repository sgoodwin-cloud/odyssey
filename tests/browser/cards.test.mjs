import { expect, openApp, openTab, test } from './fixtures.mjs';
import { CARDS } from '../../js/theme/cards.js';

test('shows every card offline, with placeholders for missing pictures', async ({ page, context, site }) => {
  await openApp(page, site);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#home')).toBeVisible();
  await openTab(page, 'Cards');
  await expect(page.locator('.myth-card h2')).toHaveText(CARDS.map((card) => card.name));

  const pictures = page.locator('.myth-card img');
  const drawn = CARDS.filter((card) => card.picture).length;
  await expect(pictures).toHaveCount(drawn);
  await expect(page.getByText('Picture coming soon')).toHaveCount(CARDS.length - drawn);
  for (const picture of await pictures.all()) {
    await picture.scrollIntoViewIfNeeded();
    await expect.poll(() => picture.evaluate((image) => image.naturalWidth)).toBe(640);
  }
});
