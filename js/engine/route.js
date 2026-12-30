// Which stop comes next, and at what level. A plain run through the topics for
// now. The seas and their map will take over from it.
import { STOP_LENGTH, questionsFor } from './stop.js';

export const DIFFICULTIES = ['easy', 'medium', 'hard'];

// The question level for a stop. A struggling subject drops one level. If there
// aren't enough questions there yet, the nearest level that has them is used,
// easier ones first. Returns null if none do.
export function levelFor({ subject, difficulty, sea, struggling }, questions, now) {
  const wanted = Math.max(1, sea + DIFFICULTIES.indexOf(difficulty) - (struggling ? 1 : 0));
  const enough = (level) => questionsFor(questions, { subject, level }, now).length >= STOP_LENGTH;
  const levels = [...new Set(questions.filter((question) => question.subject === subject).map(({ level }) => level))]
    .filter(enough)
    .sort((a, b) => a - b);
  return levels.findLast((level) => level <= wanted) ?? levels[0] ?? null;
}

// The place of the next stop, counting from 0. If two devices finished the
// same one, it only counts once.
export function nextPlace(stops) {
  const done = new Set(stops.filter(({ finishedAt }) => finishedAt).map(({ place }) => place));
  let place = 0;
  while (done.has(place)) place += 1;
  return place;
}

// The plan for the next stop, or null if no subject has enough questions. Takes
// each subject in turn, going round once at each difficulty.
export function nextStop({ subjects, questions, stops, form, now }) {
  const ready = subjects.filter((subject) =>
    levelFor({ subject, difficulty: 'easy', sea: 1 }, questions, now) !== null);
  if (!ready.length) return null;
  const place = nextPlace(stops);
  const subject = ready[place % ready.length];
  const difficulty = DIFFICULTIES[Math.floor(place / ready.length) % DIFFICULTIES.length];
  const { struggling } = form.get(subject);
  return { place, subject, difficulty, level: levelFor({ subject, difficulty, sea: 1, struggling }, questions, now) };
}

// The stop to carry on with, if there is one. Ignores any already finished on
// another device.
export function unfinishedStop(stops) {
  const done = new Set(stops.filter(({ finishedAt }) => finishedAt).map(({ place }) => place));
  return stops
    .filter(({ finishedAt, place }) => !finishedAt && !done.has(place))
    .sort((a, b) => a.startedAt - b.startedAt)[0];
}
