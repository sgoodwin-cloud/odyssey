// The rules of a stop. Knows nothing about Greece, screens or saving.
import { isCurrent, shuffle } from './pick.js';
import { dueRematches, needsVariant, rematchStates } from './rematches.js';

export const STOP_LENGTH = 10;
export const MAX_REMATCHES = 3;

// Every finished stop wins at least one laurel.
export const MAX_LAURELS = 3;
export function laurelsFor(score) {
  if (score >= 8) return 3;
  return score >= 5 ? 2 : 1;
}

export const questionsFor = (questions, { subject, level }, now) =>
  questions.filter((question) =>
    question.subject === subject && question.level === level && isCurrent(question, now));

// New questions first, then the ones seen longest ago. Any waiting for a rematch
// are only used if there aren't enough others, with the ones due soonest last.
export function pickQuestions(available, answers, count = STOP_LENGTH, random = Math.random) {
  const lastSeen = new Map();
  for (const { questionId, answeredAt } of answers) {
    lastSeen.set(questionId, Math.max(answeredAt, lastSeen.get(questionId) ?? 0));
  }
  const states = rematchStates(answers);
  const due = ({ id }) => states.get(id)?.due ?? '';
  const seenAt = ({ id }) => lastSeen.get(id) ?? 0;
  return shuffle(available, random)
    .sort((a, b) =>
      Boolean(due(a)) - Boolean(due(b)) || due(b).localeCompare(due(a)) || seenAt(a) - seenAt(b))
    .slice(0, count);
}

// Mythology rematches can appear at any mythology stop, and space ones at any space stop.
export function createStop({ plan, questions, answers, now = Date.now(), random }) {
  const states = rematchStates(answers);
  const available = questionsFor(questions, plan, now);
  const { group } = available[0];
  const due = dueRematches(questions.filter((question) => question.group === group), states, now);
  const rematches = due.slice(0, MAX_REMATCHES);
  const others = pickQuestions(
    available.filter((question) => !rematches.includes(question)),
    answers,
    STOP_LENGTH - rematches.length,
    random,
  );
  const picked = shuffle([...rematches, ...others], random);
  const idsOf = (list) => list.map(({ id }) => id);
  const asRematch = picked.filter((question) => due.includes(question));
  return {
    id: crypto.randomUUID(),
    ...plan,
    questionIds: idsOf(picked),
    rematchIds: idsOf(asRematch),
    variantIds: idsOf(asRematch.filter((question) => needsVariant(question, states))),
    startedAt: now,
    finishedAt: null,
    score: null,
  };
}

// Where a stop or a session in the den has got to, worked out from its saved answers.
export function stopProgress(stop, answers) {
  const byQuestion = new Map(
    answers.filter((answer) => answer.stopId === stop.id).map((answer) => [answer.questionId, answer]),
  );
  const marks = stop.questionIds.map((id) => byQuestion.get(id)?.correct ?? null);
  const next = marks.indexOf(null);
  return {
    marks,
    score: marks.filter(Boolean).length,
    position: next === -1 ? marks.length : next,
    complete: next === -1,
  };
}

export function finishStop(stop, answers, now = Date.now()) {
  return { ...stop, finishedAt: now, score: stopProgress(stop, answers).score };
}

// Finished stops whose saved score no longer fits their answers, corrected.
// It happens if two devices answered the same question before syncing.
export function rescoreStops(stops, answers) {
  const byStop = new Map();
  for (const answer of answers) byStop.set(answer.stopId, [...(byStop.get(answer.stopId) ?? []), answer]);
  return stops.filter(({ finishedAt }) => finishedAt).flatMap((stop) => {
    const { complete, score } = stopProgress(stop, byStop.get(stop.id) ?? []);
    return complete && score !== stop.score ? [{ ...stop, score }] : [];
  });
}
