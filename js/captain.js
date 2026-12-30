// The captain's name: asked for on the first launch, shown in the title, and
// changed in Settings. It never leaves this device.
import { CAPTAIN_NAME } from './engine/backup.js';
import { MAX_NAME_LENGTH, tidyName } from './engine/names.js';
import { titleFor } from './theme/greek.js';

const $ = (id) => document.getElementById(id);
const PROBLEM = `Type a name with up to ${MAX_NAME_LENGTH} letters.`;

function showName(name) {
  const title = titleFor(name);
  $('title').textContent = title;
  document.title = title;
  $('new-name').value = name;
}

// Resolves once the captain has a name.
export async function startCaptain(store) {
  // Returns false if the name wasn't saved.
  async function save(input, problem) {
    const name = tidyName(input.value);
    problem.textContent = name ? '' : PROBLEM;
    if (!name) return false;
    try {
      await store.setSetting(CAPTAIN_NAME, name);
    } catch {
      problem.textContent = "That didn't save. Try again.";
      return false;
    }
    showName(name);
    return true;
  }

  // iPhones can leave the page shifted after the keyboard closes.
  for (const id of ['captain-name', 'new-name']) $(id).addEventListener('blur', () => scrollTo(0, 0));
  $('new-name').addEventListener('input', () => { $('rename-status').textContent = ''; });
  $('rename-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    $('rename-status').textContent = '';
    if (await save($('new-name'), $('rename-error'))) $('rename-status').textContent = 'Name changed.';
  });

  const known = await store.getSetting(CAPTAIN_NAME);
  if (known) {
    showName(known);
    return;
  }
  $('naming').hidden = false;
  await new Promise((resolve) => {
    $('naming-form').addEventListener('submit', async (event) => {
      event.preventDefault();
      if (await save($('captain-name'), $('naming-error'))) resolve();
    });
  });
  $('naming').hidden = true;
}
