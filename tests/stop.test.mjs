import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createStop, finishStop, laurelsFor, pickQuestions, questionsFor, stopProgress,
} from '../js/engine/stop.js';
import { localDate } from '../js/engine/dates.js';

const NOW = new Date(2026, 11, 23, 18).getTime();

const makeQuestions = (count, subject = 'gods', level = 1) =>
  Array.from({ length: count }, (_, i) => ({ id: `${subject}-l${level}-${i + 1}`, subject, level }));

const answer = (questionId, answeredAt, extra = {}) => ({ questionId, answeredAt, correct: true, ...extra });

test('picks 10 different questions, new ones first', () => {
  const questions = makeQuestions(13);
  const answers = questions.slice(0, 6).map((q, i) => answer(q.id, 1000 + i));
  const picked = pickQuestions(questions, answers).map((q) => q.id);
  assert.equal(new Set(picked).size, 10);
  for (const { id } of questions.slice(6)) assert.ok(picked.includes(id), `${id} is new, so should be in`);
  // The three left over are the ones seen longest ago.
  for (const { id } of questions.slice(0, 3)) assert.ok(picked.includes(id));
});

test('a question seen again counts from the latest time', () => {
  const questions = makeQuestions(11);
  const answers = questions.map((q, i) => answer(q.id, 1000 + i));
  answers.push(answer(questions[0].id, 9000));
  assert.ok(!pickQuestions(questions, answers).includes(questions[0]));
});

test('a question is dropped the day after its checkBy date', () => {
  const today = localDate(NOW);
  const questions = [
    { id: 'a', subject: 'gods', level: 1, checkBy: '2026-12-22' },
    { id: 'b', subject: 'gods', level: 1, checkBy: today },
    { id: 'c', subject: 'gods', level: 1, checkBy: null },
    { id: 'd', subject: 'gods', level: 2 },
  ];
  assert.deepEqual(questionsFor(questions, { subject: 'gods', level: 1 }, NOW).map((q) => q.id), ['b', 'c']);
});

test('progress is worked out from the saved answers for that stop only', () => {
  const stop = createStop({
    plan: { subject: 'gods', level: 1, difficulty: 'easy', place: 0 },
    questions: makeQuestions(10),
    answers: [],
    now: NOW,
  });
  const [first, second] = stop.questionIds;
  const answers = [
    answer(first, 1, { stopId: stop.id }),
    answer(second, 2, { stopId: stop.id, correct: false }),
    answer(stop.questionIds[2], 3, { stopId: 'another' }),
  ];
  const progress = stopProgress(stop, answers);
  assert.deepEqual(progress.marks.slice(0, 3), [true, false, null]);
  assert.deepEqual([progress.position, progress.score, progress.complete], [2, 1, false]);

  const all = stop.questionIds.map((id, i) => answer(id, i, { stopId: stop.id, correct: i < 7 }));
  assert.equal(stopProgress(stop, all).complete, true);
  assert.deepEqual(
    [finishStop(stop, all, NOW).score, finishStop(stop, all, NOW).finishedAt],
    [7, NOW],
  );
});

test('every score wins between one and three laurels', () => {
  assert.deepEqual(Array.from({ length: 11 }, (_, score) => laurelsFor(score)), [1, 1, 1, 1, 1, 2, 2, 2, 3, 3, 3]);
});
