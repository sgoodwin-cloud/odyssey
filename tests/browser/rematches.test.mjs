import { backToShip, expect, findOption, startStop, openApp, playStop, test } from './fixtures.mjs';

const start = new Date('2026-12-23T18:00:00');
const later = (days) => new Date(start.getTime() + days * 86_400_000);

test('a wrong answer waits 2 days, then 14, then is sealed', async ({ page, context, site }) => {
  await page.clock.setFixedTime(start);
  await startStop(page, site);
  await page.locator('.option').nth(await findOption(page, false)).click();
  await expect(page.locator('#rematch-news')).toHaveText("A Hydra head has grown. You can face it from Friday 25 December.");
  const missed = await page.locator('#question').textContent();
  await page.locator('#continue').click();
  await playStop(page, { from: 2 });
  await expect(page.locator('#result-rematches')).toHaveText("1 Hydra head will be back in 2 days. That's your chance to beat it.");
  await backToShip(page);
  await expect(page.locator('#den-status')).toHaveText('1 Hydra head on the way, from Friday 25 December.');
  await expect(page.locator('#start-den')).toBeHidden();
  await expect(page.locator('#hydra .neck:visible')).toHaveCount(1);
  // It's too soon for it to appear in the next stop.
  await page.clock.setFixedTime(later(0.05));
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await playStop(page, { onAnswer: () => expect(page.locator('#rematch')).toBeHidden() });
  await page.close();

  // Two days later, with the browser closed in between, it's in the next stop.
  const second = await context.newPage();
  await second.clock.setFixedTime(later(2));
  await openApp(second, site);
  await expect(second.locator('#den-status')).toContainText('1 Hydra head ready');
  await second.getByRole('button', { name: 'Start', exact: true }).click();
  const rematches = [];
  await playStop(second, {
    onAnswer: async () => {
      if (await second.locator('#rematch').isHidden()) return;
      rematches.push(await second.locator('#question').textContent());
      await expect(second.locator('#rematch')).toHaveText('Hydra head: Gods and goddesses');
      await expect(second.locator('#rematch-news')).toHaveText(
        "Stunned! It will be back one last time, from Friday 8 January.");
    },
  });
  expect(rematches).toEqual([missed]);
  await second.close();

  // Fourteen days after that, it's won for good in the den.
  const third = await context.newPage();
  await third.clock.setFixedTime(later(16));
  await openApp(third, site);
  await third.getByRole('button', { name: 'Enter the den' }).click();
  await expect(third.locator('#stop-count')).toHaveText('Question 1 of 1');
  await third.locator('.option').nth(await findOption(third, true)).click();
  await expect(third.locator('#rematch-news')).toContainText('Sealed!');
  await third.locator('#continue').click();
  await expect(third.locator('#result-title')).toHaveText('Well fought!');
  await expect(third.locator('#result-laurels')).toBeHidden();
  await backToShip(third);
  await expect(third.locator('#mastered')).toHaveText('1 sealed for good so far');
  await expect(third.locator('#start-den')).toBeHidden();
});

test('leaving the den keeps the rest, and the den never counts as a stop', async ({ page, site }) => {
  await page.clock.setFixedTime(start);
  await startStop(page, site);
  await playStop(page, { right: (number) => number > 3 });
  await backToShip(page);

  await page.clock.setFixedTime(later(2));
  await page.reload();
  await page.getByRole('button', { name: 'Enter the den' }).click();
  await expect(page.locator('#stop-count')).toHaveText('Question 1 of 3');
  await page.locator('.option').nth(await findOption(page, true)).click();
  await page.locator('#continue').click();
  await page.getByRole('button', { name: 'Leave' }).click();
  await expect(page.locator('#den-status')).toContainText('2 Hydra heads ready');
  await expect(page.locator('#next-title')).toHaveText('Stop 2');
});

test('the final check uses the variant wording', async ({ page, site }) => {
  const variant = { question: 'A new wording?', options: ['Yes', 'No'], answer: 'Yes', explanation: 'It is a new wording.' };
  site.changePack = (question) => ({ ...question, variant });
  await page.clock.setFixedTime(later(20));
  await openApp(page, site);
  await page.evaluate(async (first) => {
    const { openStore } = await import('./js/engine/store.js');
    const store = await openStore();
    const day = 86_400_000;
    const base = { questionId: 'gods-l1-002', mode: 'stop' };
    await store.addAnswer({ ...base, id: 'a', stopId: 'a', answeredAt: first, correct: false });
    await store.addAnswer({ ...base, id: 'b', stopId: 'b', answeredAt: first + 2 * day, correct: true });
  }, start.getTime());
  await page.reload();
  await page.getByRole('button', { name: 'Enter the den' }).click();
  await expect(page.locator('#question')).toHaveText('A new wording?');
  await page.locator('.option', { hasText: 'Yes' }).click();
  await expect(page.locator('#rematch-news')).toContainText('Sealed!');
  await expect(page.locator('#explanation')).toContainText('It is a new wording.');
});
