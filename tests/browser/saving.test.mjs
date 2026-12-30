import { expect, openApp, test } from './fixtures.mjs';

test('answers are saved for good and never overwritten', async ({ page, site }) => {
  await openApp(page, site);
  await page.evaluate(async () => {
    const { openStore } = await import('./js/engine/store.js');
    const store = await openStore();
    await store.addAnswer({ id: 'a1', questionId: 'gods-l1-001', correct: false });
    await store.addAnswer({ id: 'a2', questionId: 'gods-l1-001', correct: true });
  });
  await page.reload();
  const { answers, refused } = await page.evaluate(async () => {
    const { openStore } = await import('./js/engine/store.js');
    const store = await openStore();
    const refused = await store.addAnswer({ id: 'a1', correct: true }).then(() => false, () => true);
    return { answers: await store.allAnswers(), refused };
  });
  expect(refused).toBe(true);
  expect(answers.map(({ id, correct }) => [id, correct])).toEqual([['a1', false], ['a2', true]]);
});

test('says so when the browser blocks saving', async ({ page, site }) => {
  await page.addInitScript(() => {
    IDBFactory.prototype.open = () => { throw new DOMException('Blocked', 'SecurityError'); };
  });
  await page.goto(site.url);
  await expect(page.getByRole('alert').filter({ hasText: "Can't save here" })).toBeVisible();
});
