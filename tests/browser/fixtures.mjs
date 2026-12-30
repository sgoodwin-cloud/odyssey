import { readFileSync, readdirSync } from 'node:fs';
import { test as base, expect } from '@playwright/test';
import { startServer } from '../../tools/serve.mjs';
import { startCloud } from '../helpers/cloud.mjs';

// Each test gets its own server, so its own web address and empty storage.
// Set site.version to publish a new version part-way through a test.
export const test = base.extend({
  site: async ({}, use) => {
    const site = { version: null };
    const server = await startServer({
      change: (file, body) => {
        // The online copy is switched off in the app itself for now.
        if (file === 'js/online-config.js' && site.cloud) {
          return body.toString()
            .replace('ONLINE = false', 'ONLINE = true')
            .replace(/ONLINE_URL = '[^']+'/, `ONLINE_URL = '${site.cloud.url}'`);
        }
        if (site.changePack && file.startsWith('packs/') && file !== 'packs/index.json') {
          return JSON.stringify(JSON.parse(body).map(site.changePack));
        }
        return site.version && ['sw.js', 'js/version.js'].includes(file)
          ? body.toString().replace(/VERSION = '[^']+'/, `VERSION = '${site.version}'`)
          : body;
      },
    });
    site.url = server.url;
    await use(site);
    await server.close();
  },
});

// The same, with an online copy to sign in to.
export const onlineTest = test.extend({
  cloud: async ({ site }, use) => {
    const cloud = await startCloud();
    site.cloud = cloud;
    await use(cloud);
    await cloud.close();
  },
});

export { expect };

// Opens the app, naming the captain if it's the first time on this device.
export async function openApp(page, site) {
  await page.goto(site.url);
  await expect(page.locator('#offline-status')).toContainText('works offline');
  await expect(page.locator('#naming:visible, #home:visible')).toHaveCount(1);
  if (await page.locator('#naming').isHidden()) return;
  await page.locator('#captain-name').fill('Robin');
  await page.getByRole('button', { name: 'Set sail' }).click();
  await expect(page.locator('#home')).toBeVisible();
}

export const openTab = (page, name) => page.locator('#tabs').getByRole('button', { name }).click();

const packs = new URL('../../packs/', import.meta.url);
// Every right answer, by wording. A question and its variant can share a wording.
const ANSWERS = new Map();
for (const file of readdirSync(packs).filter((name) => name !== 'index.json')) {
  for (const question of JSON.parse(readFileSync(new URL(file, packs), 'utf8'))) {
    for (const { question: wording, answer } of [question, question.variant ?? question]) {
      ANSWERS.set(wording, [...(ANSWERS.get(wording) ?? []), answer]);
    }
  }
}

export async function startStop(page, site) {
  await openApp(page, site);
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(page.locator('#stop-count')).toHaveText('Question 1 of 10');
}

export const backToShip = (page) => page.getByRole('button', { name: 'Back to the ship' }).click();

// Finds the option for the question on screen, right or wrong.
export async function findOption(page, right) {
  // Reopening a stop shuffles the options again, so don't read the old ones
  // while the screen is still hidden.
  await expect(page.locator('#question')).toBeVisible();
  const answers = ANSWERS.get(await page.locator('#question').textContent());
  const options = await page.locator('.option').evaluateAll((all) => all.map((b) => b.dataset.option));
  return options.findIndex((option) => answers.includes(option) === right);
}

// Plays to the end of a stop. onAnswer runs while each explanation is showing.
export async function playStop(page, { from = 1, right = () => true, onAnswer } = {}) {
  for (let number = from; number <= 10; number += 1) {
    await expect(page.locator('#stop-count')).toHaveText(`Question ${number} of 10`);
    await page.locator('.option').nth(await findOption(page, right(number))).click();
    await expect(page.locator('#feedback')).toBeVisible();
    await onAnswer?.(number);
    await page.locator('#continue').click();
  }
  await expect(page.locator('#result')).toBeVisible();
}
