// The start screen: what's next, and moving in and out of stops.
import { subjectForm } from './engine/form.js';
import { createDen, denStatus } from './engine/rematches.js';
import { nextStop, unfinishedStop } from './engine/route.js';
import { createStop } from './engine/stop.js';
import { protectStorage } from './engine/store.js';
import { showDifficulty, startStopScreen } from './stop.js';
import { hideTabs, showTab, startTabs } from './tabs.js';
import { SUBJECTS, dayName } from './theme/greek.js';
import { showTopics } from './topics.js';

const $ = (id) => document.getElementById(id);

// Tells one stop on the start screen from another.
const nameOf = (wanted) => wanted && (wanted.stop?.id ?? wanted.plan.place);

// onHome runs each time the player comes back to the start screen. catchUp
// fetches the latest from the player's other devices, and says whether anything changed.
export async function startGame({ store, questions, onHome, catchUp }) {
  const known = new Set(questions.map(({ id }) => id));
  let next = null;
  // Questions in an unfinished stop can't be used in the den as well.
  let busyIds = [];

  function showLastStop(finished) {
    const last = finished.at(-1);
    $('last-stop').hidden = !last;
    if (last) $('last-stop').textContent = `Last stop: ${SUBJECTS[last.subject]}, ${last.score} out of ${last.questionIds.length} right`;
  }

  function showDen(answers) {
    const { due, left, doneToday, waiting, nextDue, mastered } =
      denStatus({ questions, answers, busyIds, now: Date.now() });
    const count = (number) => `${number} ${number === 1 ? 'question' : 'questions'}`;
    $('den').hidden = !(due.length || waiting || mastered);
    $('start-den').hidden = !left;
    if (left) {
      $('den-status').textContent = `${count(due.length)} ready. Win them back here or at your next stops.`;
    } else if (due.length) {
      $('den-status').textContent = `That's all for today. ${count(due.length)} still to win back.`;
    } else if (waiting) {
      $('den-status').textContent =
        `${doneToday ? "That's all for today. " : ''}${count(waiting)} to come, from ${dayName(nextDue)}.`;
    } else {
      $('den-status').textContent = 'Nothing to win back at the moment.';
    }
    $('mastered').hidden = !mastered;
    $('mastered').textContent = `${mastered} mastered so far`;
  }

  async function refresh() {
    const stops = await store.allStops();
    const answers = await store.allAnswers();
    const form = subjectForm({ subjects: Object.keys(SUBJECTS), questions, stops, answers });
    // A backup from a newer version can hold questions this one doesn't have.
    const unfinished = unfinishedStop(stops.filter((stop) => stop.questionIds.every((id) => known.has(id))));

    showTopics(form);
    showLastStop(stops
      .filter((stop) => stop.finishedAt)
      .sort((a, b) => a.finishedAt - b.finishedAt));
    busyIds = unfinished?.questionIds ?? [];
    showDen(answers);

    const plan = unfinished ? null
      : nextStop({ subjects: Object.keys(SUBJECTS), questions, stops, form, now: Date.now() });
    next = unfinished ? { stop: unfinished } : plan && { plan };

    $('home').hidden = false;
    $('no-stop').hidden = Boolean(next);
    $('next-stop').hidden = !next;
    $('tabs').hidden = !$('stop').hidden;
    if (!next) return;
    const { place, subject, difficulty } = next.stop ?? next.plan;
    $('next-title').textContent = next.stop ? `Stop ${place + 1}, under way` : `Stop ${place + 1}`;
    $('next-subject').textContent = SUBJECTS[subject];
    showDifficulty($('next-difficulty'), difficulty);
    $('start-stop').textContent = next.stop ? 'Carry on' : 'Start';
  }

  function showStop(playing) {
    if (playing) hideTabs();
    else showTab('voyage');
    $('stop').hidden = !playing;
    $('tabs').hidden = playing;
  }

  const screen = startStopScreen({
    store,
    questions,
    async onLeave() {
      await refresh();
      showStop(false);
      onHome();
    },
  });
  startTabs();

  $('start-stop').addEventListener('click', async () => {
    $('start-stop').disabled = true;
    $('start-error').textContent = '';
    try {
      const offered = nameOf(next);
      if (await catchUp()) await refresh();
      if (nameOf(next) !== offered) {
        $('home-news').textContent = "You've played on another device since, so here's what's next now.";
        $('content').scrollTo(0, 0);
        $('start-stop').disabled = false;
        return;
      }
      $('home-news').textContent = '';
      let { stop } = next;
      if (!stop) {
        stop = createStop({ ...next, questions, answers: await store.allAnswers() });
        await store.saveStop(stop);
        protectStorage();
        // If opening it fails, the button carries on with this one.
        next = { stop };
      }
      showStop(true);
      await screen.open(stop);
    } catch {
      showStop(false);
      $('start-error').textContent = "The stop didn't start. Try again.";
    }
    $('start-stop').disabled = false;
  });

  $('start-den').addEventListener('click', async () => {
    $('start-den').disabled = true;
    $('den-error').textContent = '';
    try {
      if (await catchUp()) await refresh();
      const den = createDen({ questions, answers: await store.allAnswers(), busyIds });
      if (den.questionIds.length) {
        showStop(true);
        await screen.open(den);
      } else {
        await refresh();
      }
    } catch {
      showStop(false);
      $('den-error').textContent = "That didn't start. Try again.";
    }
    $('start-den').disabled = false;
  });

  // Questions come back overnight, so catch up when the app is reopened.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && $('stop').hidden) refresh();
  });

  await refresh();
  return { refresh };
}
