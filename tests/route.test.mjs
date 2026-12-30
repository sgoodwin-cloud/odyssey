import assert from 'node:assert/strict';
import test from 'node:test';
import { subjectForm } from '../js/engine/form.js';
import { levelFor, nextPlace, nextStop, unfinishedStop } from '../js/engine/route.js';

const NOW = new Date(2027, 0, 4, 18).getTime();
const make = (subject, levels) => levels.flatMap((level) =>
  Array.from({ length: 10 }, (_, index) => ({ id: `${subject}-${level}-${index}`, subject, level })));
const done = (place, extra = {}) => ({ id: `s${place}`, place, startedAt: place, finishedAt: 5, ...extra });

test('levels follow the sea, drop when struggling and never run out', () => {
  const pool = make('gods', [1, 2, 3]);
  const level = (difficulty, sea, struggling = false) =>
    levelFor({ subject: 'gods', difficulty, sea, struggling }, pool, NOW);
  assert.deepEqual(['easy', 'medium', 'hard'].map((difficulty) => level(difficulty, 1)), [1, 2, 3]);
  assert.deepEqual(['easy', 'medium', 'hard'].map((difficulty) => level(difficulty, 1, true)), [1, 1, 2]);
  assert.equal(level('medium', 2), 3);
  assert.equal(level('hard', 2), 3, 'Level 4 is missing, so the nearest below is used');
  assert.equal(levelFor({ subject: 'gods', difficulty: 'easy', sea: 1 }, pool.slice(10), NOW), 2);
  assert.equal(levelFor({ subject: 'tales', difficulty: 'easy', sea: 1 }, pool, NOW), null);
});

test('stops take each topic in turn, always at the easy level', () => {
  const questions = [...make('gods', [1, 2]), ...make('heroes', [1, 2]), ...make('tales', [1]).slice(1), ...make('space', [1])];
  const subjects = ['gods', 'heroes', 'tales'];
  const form = subjectForm({ subjects, questions, stops: [], answers: [] });
  const plans = Array.from({ length: 4 }, (_, place) =>
    nextStop({ subjects, questions, stops: Array.from({ length: place }, (__, index) => done(index)), form, now: NOW }));
  assert.deepEqual(plans.map(({ place, subject, level }) => [place, subject, level]), [
    [0, 'gods', 1], [1, 'heroes', 1], [2, 'gods', 1], [3, 'heroes', 1],
  ], 'tales has only 9 questions, so it waits, and space is never asked for');
  assert.ok(plans.every((plan) => plan.difficulty === 'easy' && !('sea' in plan)));
  assert.equal(nextStop({ subjects: ['tales'], questions, stops: [], form, now: NOW }), null);
});

test('the same stop finished on two devices counts once', () => {
  assert.equal(nextPlace([done(0), done(0, { id: 'other' })]), 1);
  assert.equal(nextPlace([]), 0);
});

test('carries on with an unfinished stop, unless another device finished it', () => {
  const open = done(1, { id: 'open', finishedAt: null });
  assert.equal(unfinishedStop([done(0), open]), open);
  assert.equal(unfinishedStop([done(0), done(1), open]), undefined);
});
