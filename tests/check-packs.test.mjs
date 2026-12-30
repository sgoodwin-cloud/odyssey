import assert from 'node:assert/strict';
import test from 'node:test';
import { checkPacks } from '../tools/check-packs.mjs';

const TODAY = '2026-12-23';

const question = (changes = {}) => ({
  id: 'gods-l1-001',
  subject: 'gods',
  topic: 'addition',
  level: 1,
  question: 'What is 1 + 1?',
  options: ['1', '2', '3', '11'],
  answer: '2',
  explanation: 'One and one more is 2.',
  checkBy: null,
  ...changes,
});

function check(questions, entry = {}) {
  const file = 'gods-level-1.json';
  const index = [{ file, subject: 'gods', group: 'myth', level: 1, count: questions.length, ...entry }];
  return checkPacks(index, [{ file, questions }], TODAY);
}

function assertError(result, pattern) {
  assert.ok(result.errors.some((e) => pattern.test(e)), `expected ${pattern}, got ${JSON.stringify(result.errors)}`);
}

test('a good question passes', () => {
  assert.deepEqual(check([question()]), { errors: [], warnings: [], total: 1 });
});

test('catches duplicate IDs', () => {
  assertError(check([question(), question()]), /duplicate ID/);
});

test('catches an answer that is not an option', () => {
  assertError(check([question({ answer: '4' })]), /not one of the options/);
});

test('catches repeated options', () => {
  assertError(check([question({ options: ['2', '3', '3 '] })]), /repeated option/);
});

test('catches a missing explanation', () => {
  assertError(check([question({ explanation: ' ' })]), /missing explanation/);
});

test('checks variants as strictly as questions', () => {
  const variant = { question: 'What is 2 + 2?', options: ['3', '5'], answer: '4', explanation: '' };
  const result = check([question({ variant })]);
  assertError(result, /variant: answer "4"/);
  assertError(result, /variant: missing explanation/);
});

test('warns when a variant repeats the original answer', () => {
  const variant = { question: 'What is 3 - 1?', options: ['2', '4'], answer: '2', explanation: '3 take away 1 is 2.' };
  const result = check([question({ variant })]);
  assert.deepEqual(result.errors, []);
  assert.match(result.warnings[0], /same answer/);
});

test('catches a question in the wrong pack', () => {
  assertError(check([question({ level: 2 })]), /wrong level/);
  assertError(check([question({ subject: 'space' })]), /wrong subject/);
});

test('catches an index that is out of step', () => {
  assertError(check([question()], { count: 2 }), /says 2 questions, found 1/);
  assertError(checkPacks([], [{ file: 'gods-level-1.json', questions: [question()] }], TODAY), /not listed/);
  const index = [{ file: 'gods-level-1.json', subject: 'gods', group: 'myth', level: 1, count: 1 }];
  assertError(checkPacks(index, [], TODAY), /doesn't exist/);
});

test('catches bad dates and warns about past ones', () => {
  assertError(check([question({ checkBy: '2027-02-30' })]), /checkBy must be a date/);
  assert.match(check([question({ checkBy: '2026-12-22' })]).warnings[0], /has passed/);
  assert.deepEqual(check([question({ checkBy: TODAY })]).warnings, []);
});

test('allows a guide to saying a name, but not an empty one', () => {
  assert.deepEqual(check([question({ say: 'KROH-nuss' })]).errors, []);
  assertError(check([question({ say: ' ' })]), /empty say/);
});

test('only allows myth and space packs', () => {
  assertError(check([question()], { group: 'football' }), /unknown group/);
});
