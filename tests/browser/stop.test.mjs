import { backToShip, expect, findOption, startStop, openApp, test } from './fixtures.mjs';

const press = (page, isMobile, locator) => (isMobile ? locator.tap() : locator.click());

test('a full stop by mouse or touch, with feedback and a result', async ({ page, site, isMobile }) => {
  await startStop(page, site);
  for (let number = 1; number <= 10; number += 1) {
    await expect(page.locator('#stop-count')).toHaveText(`Question ${number} of 10`);
    const right = number > 2;
    await press(page, isMobile, page.locator('.option').nth(await findOption(page, right)));
    await expect(page.locator('#verdict')).toContainText(right ? 'Right!' : 'Not this time');
    await expect(page.locator('#explanation')).not.toBeEmpty();
    await expect(page.locator('.option.right')).toHaveCount(1);
    await expect(page.locator('.option.wrong')).toHaveCount(right ? 0 : 1);
    await expect(page.locator('#continue')).toBeInViewport();
    await press(page, isMobile, page.locator('#continue'));
  }
  await expect(page.locator('#result-title')).toHaveText('Fair winds!');
  await expect(page.locator('#result-score')).toHaveText('8 out of 10 right. You won 3 laurels.');
  await expect(page.locator('#result .laurel.won')).toHaveCount(3);

  await backToShip(page);
  await expect(page.locator('#last-stop')).toContainText('8 out of 10 right');
  // Finished for good: the next stop is a different one, even after reopening.
  await expect(page.locator('#next-title')).toHaveText('Stop 2');
  await expect(page.locator('#next-difficulty')).toHaveText('Easy');
  await page.reload();
  await expect(page.locator('#next-title')).toHaveText('Stop 2');
});

test('a full stop by keyboard alone', async ({ page, site, isMobile }) => {
  test.skip(isMobile, 'Keyboard is for computers');
  await startStop(page, site);
  for (let number = 1; number <= 10; number += 1) {
    await expect(page.locator('#stop-count')).toHaveText(`Question ${number} of 10`);
    await page.keyboard.press(String((await findOption(page, false)) + 1));
    await expect(page.locator('#feedback')).toBeVisible();
    await page.keyboard.press('Enter');
  }
  await expect(page.locator('#result-score')).toHaveText('0 out of 10 right. You won 1 laurel.');
  await expect(page.locator('#result-title')).toHaveText('Rough seas, but you made it');
  await page.keyboard.press('Enter');
  await expect(page.locator('#last-stop')).toContainText('0 out of 10 right');
});

test('holding Enter down does not skip the explanation', async ({ page, site, isMobile }) => {
  test.skip(isMobile, 'Keyboard is for computers');
  await startStop(page, site);
  await page.locator('.option').first().focus();
  await page.keyboard.down('Enter');
  await expect(page.locator('#feedback')).toBeVisible();
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(page.locator('#feedback')).toBeVisible();
  await expect(page.locator('#stop-count')).toHaveText('Question 1 of 10');
});

test('leaving halfway keeps the place, even after closing the page', async ({ page, context, site }) => {
  await startStop(page, site);
  await page.locator('.option').nth(await findOption(page, true)).click();
  await page.locator('#continue').click();
  await expect(page.locator('#stop-count')).toHaveText('Question 2 of 10');
  const question = await page.locator('#question').textContent();

  await page.getByRole('button', { name: 'Leave' }).click();
  await expect(page.locator('#next-title')).toHaveText('Stop 1, under way');
  await page.close();

  const reopened = await context.newPage();
  await openApp(reopened, site);
  await reopened.getByRole('button', { name: 'Carry on' }).click();
  await expect(reopened.locator('#stop-count')).toHaveText('Question 2 of 10');
  await expect(reopened.locator('#stop-score')).toHaveText('1 right so far');
  await expect(reopened.locator('#question')).toHaveText(question);
});

test('a question answered in one tab cannot be answered again in another', async ({ page, context, site }) => {
  await startStop(page, site);
  const other = await context.newPage();
  await openApp(other, site);
  await other.getByRole('button', { name: 'Carry on' }).click();
  await expect(other.locator('#stop-count')).toHaveText('Question 1 of 10');

  await page.locator('.option').first().click();
  await expect(page.locator('#feedback')).toBeVisible();
  await other.locator('.option').first().click();
  await expect(other.locator('#stop-count')).toHaveText('Question 2 of 10');
});

test('hints appear only when asked for', async ({ page, site }) => {
  site.changePack = (question) => ({ ...question, hint: 'Think of the sky.' });
  await startStop(page, site);
  await expect(page.locator('#hint')).toBeHidden();
  await page.getByRole('button', { name: 'Show a hint' }).click();
  await expect(page.locator('#hint')).not.toBeEmpty();
});

test('how to say a name appears only after answering', async ({ page, site }) => {
  site.changePack = (question) => ({ ...question, say: 'Cronus: KROH-nuss' });
  await startStop(page, site);
  await expect(page.locator('#say')).toBeHidden();
  await page.locator('.option').first().click();
  await expect(page.locator('#say')).toHaveText('How to say it. Cronus: KROH-nuss');
});
