import { handOver, startBackup } from './backup.js';
import { openStore } from './engine/store.js';
import { startCaptain } from './captain.js';
import { showCards } from './cards.js';
import { startGame } from './game.js';
import { startInstall } from './install.js';
import { loadQuestions } from './packs.js';
import { startSync } from './sync.js';
import { startTabs } from './tabs.js';
import { checkForUpdate, startUpdates, useNewVersion } from './update.js';
import { VERSION } from './version.js';

const $ = (id) => document.getElementById(id);

const UPDATE_MESSAGES = {
  current: "You're up to date.",
  ready: 'A new version is ready.',
  coming: "There's a new version, but it hasn't arrived yet. Try again in 10 minutes.",
  offline: "Can't check at the moment. Are you online?",
  unsupported: "This browser can't save the app for offline use.",
};

function showUpdateBar() {
  $('update-bar').hidden = false;
}

async function onCheckClick() {
  const button = $('check-update');
  button.disabled = true;
  $('update-status').textContent = 'Checking...';
  const result = await checkForUpdate();
  $('update-status').textContent = UPDATE_MESSAGES[result];
  if (result === 'ready') showUpdateBar();
  button.disabled = false;
}

async function start() {
  let store;
  let game;
  let backup;
  let sync;
  // Something arrived from another device while a stop was on.
  let outOfDate = false;

  async function refreshScreens() {
    outOfDate = !$('stop').hidden;
    if (outOfDate) return;
    await game?.refresh();
    await backup.refresh();
  }

  try {
    store = await openStore();
    backup = startBackup({
      store,
      onLoaded: async () => { await game?.refresh(); },
      savedOnline: async () => (await sync?.savedOnline()) ?? false,
    });
    await backup.refresh();
    $('backup').hidden = false;
    sync = await startSync({ store, onChanged: refreshScreens, saveFile: handOver });
  } catch {
    $('storage-error').hidden = false;
    return;
  }
  await startCaptain(store);
  showCards();
  startTabs();
  $('tabs').hidden = false;
  try {
    const questions = await loadQuestions();
    $('question-count').textContent = `${questions.length} questions loaded`;
    game = await startGame({
      store,
      questions,
      catchUp: sync.catchUp,
      async onHome() {
        if (outOfDate) await refreshScreens();
        else await backup.refresh();
      },
    });
  } catch {
    $('question-count').textContent = "The questions didn't load.";
    $('load-error').hidden = false;
    $('tabs').querySelector('[data-tab=topics]').hidden = true;
  }
  sync.syncNow();
}

$('version').textContent = `Version ${VERSION}`;
$('check-update').addEventListener('click', onCheckClick);
$('update-now').addEventListener('click', () => {
  $('update-now').disabled = true;
  useNewVersion();
});

startInstall({ button: $('install'), tip: $('install-tip') });
start();
startUpdates({
  onUpdateReady: showUpdateBar,
  onOfflineReady: () => {
    $('offline-status').textContent = 'Saved on this device, so it works offline';
  },
}).catch(() => {
  $('offline-status').textContent = "Couldn't save the app for offline use";
});
