import assert from 'node:assert/strict';
import test from 'node:test';
import { createAnswer } from '../js/engine/answers.js';
import { tidyName } from '../js/engine/names.js';

const question = { options: ['1', '2', '3'], answer: '2' };
const base = { questionId: 'gods-l1-001', question, chosen: '2', mode: 'stop', stopId: 'm1', now: 1000 };

test('an answer records everything the engine needs later', () => {
  assert.deepEqual(createAnswer(base), {
    id: 'm1:gods-l1-001',
    questionId: 'gods-l1-001',
    answeredAt: 1000,
    chosen: '2',
    correct: true,
    usedVariant: false,
    mode: 'stop',
    stopId: 'm1',
  });
});

test('a wrong option is recorded as wrong', () => {
  assert.equal(createAnswer({ ...base, chosen: '3' }).correct, false);
});

test('every answer needs a stop, battle or den session', () => {
  assert.equal(createAnswer({ ...base, mode: 'den', stopId: 't1' }).id, 't1:gods-l1-001');
  assert.throws(() => createAnswer({ ...base, stopId: undefined }), /stop, battle or den/);
});

test('refuses an option that was never offered', () => {
  assert.throws(() => createAnswer({ ...base, chosen: '9' }), /not an option/);
});

test('names are tidied, and empty or long ones refused', () => {
  assert.equal(tidyName('  Wine-dark   Sailor '), 'Wine-dark Sailor');
  assert.equal(tidyName('   '), null);
  assert.equal(tidyName('x'.repeat(24)), 'x'.repeat(24));
  assert.equal(tidyName('x'.repeat(25)), null);
});
