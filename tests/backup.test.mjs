import assert from 'node:assert/strict';
import test from 'node:test';
import { backupDue, createBackup, mergeBackup, readBackup } from '../js/engine/backup.js';

const answer = (id, extra = {}) =>
  ({ id, questionId: 'gods-l1-001', answeredAt: 5, correct: true, mode: 'stop', stopId: 'm', ...extra });
const stop = (id, extra = {}) => ({
  id, subject: 'gods', difficulty: 'easy', place: 0,
  startedAt: 1, updatedAt: 1, finishedAt: null, score: null, questionIds: ['gods-l1-001'], ...extra,
});
const name = (value, updatedAt) => ({ key: 'patron-god', value, updatedAt });
const sea = (number, extra = {}) => ({ id: `sea-${number}`, number, startedAt: 5, ...extra });
const card = (id, extra = {}) => ({ id, card: 'zeus', chosenAt: 5, ...extra });
const empty = { answers: [], stops: [], seas: [], cards: [], settings: [] };

test('a backup reads back the same, without this device\'s own notes or the captain\'s name', () => {
  const records = { answers: [answer('a')], stops: [stop('m', { sea: 1 })], seas: [sea(1)], cards: [card('m')], settings: [name('Athena', 1)] };
  const withNote = { ...records, settings: [...records.settings, { key: 'last-backup', value: 9, updatedAt: 9 }, { key: 'captain-name', value: 'Alex', updatedAt: 9 }] };
  assert.deepEqual(readBackup(createBackup(withNote)), records);
});

test('refuses files that are not a complete backup', () => {
  const code = (text) => {
    try { readBackup(text); } catch (error) { return error.code; }
    return 'accepted';
  };
  const change = (extra) => JSON.stringify({ ...JSON.parse(createBackup(empty)), ...extra });
  assert.equal(code(change({})), 'accepted');
  assert.equal(code('not a backup'), 'unreadable');
  assert.equal(code('null'), 'unreadable');
  assert.equal(code('{"app":"another-app"}'), 'unreadable');
  assert.equal(code(change({ answers: undefined })), 'unreadable');
  assert.equal(code(change({ answers: [answer('a'), { id: 'b' }] })), 'unreadable');
  assert.equal(code(change({ stops: [stop('m', { questionIds: null })] })), 'unreadable');
  assert.equal(code(change({ settings: [{ value: 7 }] })), 'unreadable');
  assert.equal(code(change({ seas: [sea(1, { id: 'sea-2' })] })), 'unreadable');
  assert.equal(code(change({ format: 2 })), 'newer');
});

test('the first start of a sea wins, and a card choice never changes', () => {
  const merge = (kind, mine, theirs) =>
    mergeBackup({ ...empty, [kind]: [mine] }, { ...empty, [kind]: [theirs] })[kind].length;
  assert.equal(merge('seas', sea(1), sea(1, { startedAt: 4 })), 1);
  assert.equal(merge('seas', sea(1), sea(1)), 0);
  assert.equal(merge('seas', sea(1), sea(2)), 1);
  assert.equal(merge('cards', card('m'), card('m', { card: 'hera', chosenAt: 1 })), 0);
  assert.equal(merge('cards', card('m'), card('n')), 1);
});

test('merging adds what is missing and keeps what is here', () => {
  const mine = { ...empty, answers: [answer('a'), answer('b')] };
  const theirs = { ...empty, answers: [answer('b', { correct: false }), answer('c')] };
  assert.deepEqual(mergeBackup(mine, theirs).answers.map(({ id }) => id), ['c']);
});

test('a finished stop beats an unfinished one, whichever is newer', () => {
  const done = stop('m', { finishedAt: 5, score: 7, updatedAt: 5 });
  const open = stop('m', { updatedAt: 9 });
  assert.equal(mergeBackup({ ...empty, stops: [open] }, { ...empty, stops: [done] }).stops.length, 1);
  assert.equal(mergeBackup({ ...empty, stops: [done] }, { ...empty, stops: [open] }).stops.length, 0);
});

test('the latest patron god wins', () => {
  const merge = (mine, theirs) =>
    mergeBackup({ ...empty, settings: [mine] }, { ...empty, settings: [theirs] }).settings.length;
  assert.equal(merge(name('Old', 1), name('New', 2)), 1);
  assert.equal(merge(name('New', 2), name('Old', 1)), 0);
  assert.equal(merge(name('Same', 1), name('Same', 1)), 0);
});

test('reminds after a week of answers without a backup', () => {
  const at = (day) => new Date(2026, 11, day, 18).getTime();
  const played = [answer('a', { answeredAt: at(1) }), answer('b', { answeredAt: at(10) })];
  assert.equal(backupDue([], undefined, at(20)), false);
  assert.equal(backupDue(played, undefined, at(7)), false);
  assert.equal(backupDue(played, undefined, at(8)), true);
  assert.equal(backupDue(played, at(5), at(16)), false);
  assert.equal(backupDue(played, at(5), at(17)), true);
  assert.equal(backupDue(played, at(11), at(30)), false);
});
