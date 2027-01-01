import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import { CARDS } from '../js/theme/cards.js';

test('every picture belongs to a card, and every card that needs one has it', () => {
  const files = readdirSync(new URL('../cards/', import.meta.url)).sort();
  const expected = CARDS.filter((card) => card.picture).map((card) => `${card.id}.webp`).sort();
  assert.deepEqual(files, expected);
});

test('no two cards share an ID', () => {
  assert.equal(new Set(CARDS.map((card) => card.id)).size, CARDS.length);
});
