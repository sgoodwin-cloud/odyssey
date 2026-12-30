// Turns everything saved into one file, and merges a file back in.
import { MODES } from './answers.js';
import { addDays, localDate } from './dates.js';

const APP = 'odyssey';
const FORMAT = 1;
const REMIND_AFTER = 7;

export const LAST_BACKUP = 'last-backup';
export const CAPTAIN_NAME = 'captain-name';
// Settings that never leave this device, in a backup or online.
export const DEVICE_ONLY = [LAST_BACKUP, CAPTAIN_NAME];

export function createBackup({ answers, stops, seas, cards, settings }, now = Date.now()) {
  return JSON.stringify({
    app: APP,
    format: FORMAT,
    savedAt: now,
    answers,
    stops,
    seas,
    cards,
    settings: settings.filter(({ key }) => !DEVICE_ONLY.includes(key)),
  });
}

const isText = (value) => typeof value === 'string' && value !== '';
const isTime = Number.isFinite;

const isAnswer = (answer) =>
  isText(answer?.id) && isText(answer.questionId) && isTime(answer.answeredAt) &&
  typeof answer.correct === 'boolean' && isText(answer.stopId) &&
  MODES.includes(answer.mode);

// sea is missing from stops played before there was a map.
const isStop = (stop) =>
  isText(stop?.id) && isText(stop.subject) && isText(stop.difficulty) &&
  Number.isInteger(stop.place) && (stop.sea === undefined || Number.isInteger(stop.sea)) &&
  isTime(stop.startedAt) && isTime(stop.updatedAt) &&
  Array.isArray(stop.questionIds) && stop.questionIds.every(isText) &&
  (stop.finishedAt === null || (isTime(stop.finishedAt) && Number.isInteger(stop.score)));

const isSea = (sea) =>
  Number.isInteger(sea?.number) && sea.id === `sea-${sea.number}` && isTime(sea.startedAt);

// The ID comes from the stop or head that earned the card.
const isCard = (card) => isText(card?.id) && isText(card.card) && isTime(card.chosenAt);

const isSetting = (setting) =>
  isText(setting?.key) && isTime(setting.updatedAt);

// Returns the saved records. Throws an error whose code is 'newer' or 'unreadable'.
export function readBackup(text) {
  const refuse = (code) => Object.assign(new Error(`Backup is ${code}`), { code });
  let backup;
  try {
    backup = JSON.parse(text);
  } catch {
    throw refuse('unreadable');
  }
  if (backup?.app !== APP) throw refuse('unreadable');
  if (backup.format > FORMAT) throw refuse('newer');
  const { answers, stops, seas, cards, settings } = backup;
  const all = (list, check) => Array.isArray(list) && list.every(check);
  if (!all(answers, isAnswer) || !all(stops, isStop) || !all(seas, isSea) || !all(cards, isCard) || !all(settings, isSetting)) {
    throw refuse('unreadable');
  }
  return { answers, stops, seas, cards, settings: settings.filter(({ key }) => !DEVICE_ONLY.includes(key)) };
}

// The records to save so that nothing on the device is lost. A finished stop
// beats an unfinished one, the first start of a sea wins, and otherwise the
// latest edit wins. Answers and card choices never change.
export function mergeBackup(current, incoming) {
  const missingOrBeaten = (key, beats) => {
    const mine = new Map(current[key].map((record) => [record.id ?? record.key, record]));
    return incoming[key].filter((record) => {
      const existing = mine.get(record.id ?? record.key);
      return !existing || beats(record, existing);
    });
  };
  return {
    answers: missingOrBeaten('answers', () => false),
    stops: missingOrBeaten('stops', (theirs, mine) =>
      Boolean(theirs.finishedAt) === Boolean(mine.finishedAt)
        ? theirs.updatedAt > mine.updatedAt
        : Boolean(theirs.finishedAt)),
    seas: missingOrBeaten('seas', (theirs, mine) => theirs.startedAt < mine.startedAt),
    cards: missingOrBeaten('cards', () => false),
    settings: missingOrBeaten('settings', (theirs, mine) => theirs.updatedAt > mine.updatedAt),
  };
}

// True once there are answers at least a week old that aren't in a backup.
export function backupDue(answers, lastBackup, now) {
  const unsaved = answers.map(({ answeredAt }) => answeredAt).filter((time) => time > (lastBackup ?? 0));
  if (!unsaved.length) return false;
  const oldest = unsaved.reduce((a, b) => Math.min(a, b));
  return addDays(localDate(oldest), REMIND_AFTER) <= localDate(now);
}
