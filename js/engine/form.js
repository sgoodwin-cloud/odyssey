// How each subject is going, worked out from the saved answers: a rating to
// show, and whether its questions should be easier for a while.
export const START_RATING = 50;

const MIN_RATING = 1;
const MAX_RATING = 99;
const GAINS = { easy: 1, medium: 2, hard: 3 };
const DEN_GAIN = 1;

const RECENT = 20;
const ENOUGH = 10;
const STRUGGLING_BELOW = 0.5;
const RECOVERED_FROM = 0.7;

// Returns { rating, struggling } for each subject, by name.
export function subjectForm({ subjects, questions, stops, answers }) {
  const subjectOf = new Map(questions.map(({ id, subject }) => [id, subject]));
  const difficultyOf = new Map(stops.map(({ id, difficulty }) => [id, difficulty]));
  const form = new Map(subjects.map((subject) =>
    [subject, { rating: START_RATING, struggling: false, recent: [] }]));

  for (const answer of answers.toSorted((a, b) => a.answeredAt - b.answeredAt)) {
    const state = form.get(subjectOf.get(answer.questionId));
    if (!state) continue;

    const gain = GAINS[difficultyOf.get(answer.stopId)] ?? DEN_GAIN;
    const rating = state.rating + (answer.correct ? gain : -1);
    state.rating = Math.min(MAX_RATING, Math.max(MIN_RATING, rating));

    state.recent = [...state.recent, answer.correct].slice(-RECENT);
    if (state.recent.length < ENOUGH) continue;
    const share = state.recent.filter(Boolean).length / state.recent.length;
    if (state.struggling ? share >= RECOVERED_FROM : share < STRUGGLING_BELOW) {
      state.struggling = !state.struggling;
      // Judge the next change only on answers given since this one.
      state.recent = [];
    }
  }
  return new Map([...form].map(([subject, { rating, struggling }]) => [subject, { rating, struggling }]));
}
