import assert from 'node:assert/strict';
import test from 'node:test';
import { howToConnect } from '../js/engine/voyages.js';
import { rescoreStops } from '../js/engine/stop.js';

const voyage = (extra = {}) => ({ answers: [], stops: [], seas: [], cards: [], settings: [], ...extra });
const played = (id) => voyage({ stops: [{ id, finishedAt: 5 }] });

test('only asks when both places have a voyage of their own', () => {
  assert.equal(howToConnect(played('a'), voyage()), 'combine');
  assert.equal(howToConnect(voyage(), voyage()), 'combine');
  assert.equal(howToConnect(voyage({ settings: [{ key: 'patron-god' }] }), played('a')), 'replace');
  assert.equal(howToConnect(played('a'), played('b')), 'ask');
  // The same voyage, moved over with a backup file.
  assert.equal(howToConnect(played('a'), played('a')), 'combine');
});

test('corrects a finished stop whose score no longer fits its answers', () => {
  const stop = { id: 'm', questionIds: ['q1', 'q2'], finishedAt: 5, score: 2 };
  const answer = (questionId, correct) => ({ stopId: 'm', questionId, correct });
  assert.deepEqual(rescoreStops([stop], [answer('q1', true), answer('q2', false)]).map(({ score }) => score), [1]);
  assert.deepEqual(rescoreStops([stop], [answer('q1', true), answer('q2', true)]), []);
  // Some answers haven't arrived yet, so leave it alone.
  assert.deepEqual(rescoreStops([stop], [answer('q1', true)]), []);
});
