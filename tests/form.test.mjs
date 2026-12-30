import assert from 'node:assert/strict';
import test from 'node:test';
import { subjectForm } from '../js/engine/form.js';

function form(marks, { difficulty = 'easy', mode = 'stop' } = {}) {
  return subjectForm({
    subjects: ['gods', 'tales'],
    questions: [{ id: 'q', subject: 'gods' }],
    stops: mode === 'stop' ? [{ id: 'm', difficulty }] : [],
    answers: marks.map((correct, index) => ({ questionId: 'q', stopId: 'm', answeredAt: index + 1, correct })),
  });
}
const marks = (right, wrong) => [...Array(right).fill(true), ...Array(wrong).fill(false)];

test('ratings follow the difficulty and stay between 1 and 99', () => {
  assert.equal(form([]).get('gods').rating, 50);
  assert.equal(form(marks(7, 3)).get('gods').rating, 54);
  assert.equal(form(marks(7, 3), { difficulty: 'hard' }).get('gods').rating, 68);
  assert.equal(form(marks(2, 0), { mode: 'den' }).get('gods').rating, 52);
  assert.equal(form(marks(40, 0), { difficulty: 'hard' }).get('gods').rating, 99);
  assert.equal(form(marks(0, 80)).get('gods').rating, 1);
  assert.equal(form(marks(7, 3)).get('tales').rating, 50);
});

test('a struggling subject is spotted after 10 answers and recovers on new ones', () => {
  const struggling = (list) => form(list).get('gods').struggling;
  assert.equal(struggling(marks(0, 9)), false);
  assert.equal(struggling(marks(4, 6)), true);
  assert.equal(struggling(marks(5, 5)), false);
  const down = marks(4, 6);
  assert.equal(struggling([...down, ...marks(9, 0)]), true);
  assert.equal(struggling([...down, ...marks(6, 4)]), true);
  assert.equal(struggling([...down, ...marks(7, 3)]), false);
});
