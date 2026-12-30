// The stop and den screens: questions, feedback and the final result.
import { element } from './element.js';
import { createAnswer } from './engine/answers.js';
import { shuffle } from './engine/pick.js';
import { rematchStates } from './engine/rematches.js';
import { MAX_LAURELS, finishStop, laurelsFor, stopProgress } from './engine/stop.js';
import { DIFFICULTIES, STOP_MESSAGES, SUBJECTS, headCount, hydraNews, laurelCount } from './theme/greek.js';

const $ = (id) => document.getElementById(id);

export function showDifficulty(badge, difficulty) {
  badge.textContent = DIFFICULTIES[difficulty];
  badge.className = `badge ${difficulty}`;
}

const SVG = 'http://www.w3.org/2000/svg';

// Draws the laurels won, with the rest faded. The words beside them say how many.
export function showLaurels(place, laurels) {
  place.replaceChildren(...Array.from({ length: MAX_LAURELS }, (_, index) => {
    const drawing = document.createElementNS(SVG, 'svg');
    const use = document.createElementNS(SVG, 'use');
    use.setAttribute('href', '#laurel');
    drawing.setAttribute('class', index < laurels ? 'laurel won' : 'laurel');
    drawing.append(use);
    return drawing;
  }));
}

// onLeave runs when the player goes back to the start screen, finished or not.
export function startStopScreen({ store, questions, onLeave }) {
  const isDen = () => stop.mode === 'den';
  const isRematch = () => Boolean(stop.rematchIds?.includes(question.id));
  const byId = new Map(questions.map((question) => [question.id, question]));
  // A den session has the same shape as a stop, but isn't saved as one.
  let stop = null;
  let question = null;
  // The wording on screen: the question itself or its variant.
  let wording = null;
  // 'asking', 'saving', 'answered' or 'over'. Stops double taps counting twice.
  let stage = 'over';

  function showMarks(marks) {
    $('marks').replaceChildren(...marks.map((mark, index) => {
      const state = mark === null ? (index === marks.indexOf(null) ? 'now' : '') : mark ? 'right' : 'wrong';
      return element('li', state, mark === null ? '' : mark ? '✓' : '✗');
    }));
  }

  function askNext(answers) {
    const { marks, score, position } = stopProgress(stop, answers);
    question = byId.get(stop.questionIds[position]);
    const usesVariant = Boolean(stop.variantIds?.includes(question.id));
    wording = usesVariant ? question.variant : question;
    $('rematch').hidden = !isRematch();
    $('rematch').textContent = `Hydra head: ${SUBJECTS[question.subject]}`;
    showMarks(marks);
    $('stop-count').textContent = `Question ${position + 1} of ${marks.length}`;
    $('stop-score').textContent = `${score} right so far`;
    $('question').textContent = wording.question;
    $('options').replaceChildren(...shuffle(wording.options).map((option, index) => {
      const button = element('button', 'option');
      button.type = 'button';
      button.dataset.option = option;
      const key = element('span', 'key', String(index + 1));
      key.setAttribute('aria-hidden', 'true');
      button.append(key, element('span', 'option-text', option));
      button.addEventListener('click', () => choose(option));
      const item = document.createElement('li');
      item.append(button);
      return item;
    }));
    $('show-hint').hidden = !question.hint;
    $('hint').hidden = true;
    $('feedback').hidden = true;
    $('stop-error').textContent = '';
    stage = 'asking';
    $('content').scrollTo(0, 0);
    $('question').focus();
  }

  function showFeedback(chosen, answers) {
    const { answer } = wording;
    const correct = chosen === answer;
    for (const button of $('options').querySelectorAll('button')) {
      const { option } = button.dataset;
      button.disabled = true;
      if (option === answer) {
        button.classList.add('right');
        button.append(element('span', 'mark', correct ? '✓ Your answer' : '✓ Right answer'));
      } else if (option === chosen) {
        button.classList.add('wrong');
        button.append(element('span', 'mark', '✗ Your answer'));
      }
    }
    const { marks, score, complete } = stopProgress(stop, answers);
    showMarks(marks);
    $('stop-score').textContent = `${score} right so far`;
    $('show-hint').hidden = true;
    $('verdict').textContent = correct ? 'Right!' : `Not this time. Right answer: ${answer}`;
    $('explanation').textContent = wording.explanation;
    $('say').hidden = !question.say;
    $('say').textContent = question.say ? `How to say it. ${question.say}` : '';
    const news = hydraNews(rematchStates(answers).get(question.id), correct, isRematch());
    $('rematch-news').textContent = news;
    $('rematch-news').hidden = !news;
    $('continue').textContent = complete ? 'Finish' : 'Next question';
    $('feedback').hidden = false;
    stage = 'answered';
    $('continue').focus();
    $('feedback').scrollIntoView({ block: 'nearest' });
  }

  async function choose(chosen) {
    if (stage !== 'asking') return;
    stage = 'saving';
    try {
      await store.addAnswer(createAnswer({
        questionId: question.id,
        question: wording,
        chosen,
        usedVariant: wording !== question,
        mode: isDen() ? 'den' : 'stop',
        stopId: stop.id,
      }));
    } catch (error) {
      // Already answered, most likely in another tab. Carry on from there.
      if (error?.name === 'ConstraintError') return void open(stop);
      $('stop-error').textContent = "That answer didn't save. Try again.";
      stage = 'asking';
      return;
    }
    showFeedback(chosen, await store.allAnswers());
  }

  function showResult({ score, marks }) {
    const wrong = marks.length - score;
    const laurels = laurelsFor(score);
    $('result-laurels').hidden = isDen();
    if (!isDen()) showLaurels($('result-laurels'), laurels);
    $('result-title').textContent = isDen() ? 'Well fought!' : STOP_MESSAGES[laurels];
    $('result-score').textContent = isDen()
      ? `${score} out of ${marks.length} beaten`
      : `${score} out of ${marks.length} right. You won ${laurelCount(laurels)}.`;
    $('result-rematches').hidden = !wrong;
    $('result-rematches').textContent =
      `${headCount(wrong)} will be back in 2 days. That's your chance to beat ${wrong === 1 ? 'it' : 'them'}.`;
    $('playing').hidden = true;
    $('result').hidden = false;
    stage = 'over';
    $('content').scrollTo(0, 0);
    $('result-title').focus();
  }

  // Starts a new stop, or picks up one that was left.
  async function open(toOpen) {
    stop = toOpen;
    const answers = await store.allAnswers();
    const progress = stopProgress(stop, answers);
    if (progress.complete) {
      if (!isDen()) await store.saveStop(finishStop(stop, answers));
      showResult(progress);
      return;
    }
    $('stop-difficulty').hidden = isDen();
    $('stop-subject').textContent = isDen() ? "The Hydra's Den" : SUBJECTS[stop.subject];
    if (!isDen()) showDifficulty($('stop-difficulty'), stop.difficulty);
    $('result').hidden = true;
    $('playing').hidden = false;
    askNext(answers);
  }

  async function next() {
    if (stage !== 'answered') return;
    stage = 'saving';
    try {
      await open(stop);
    } catch {
      $('stop-error').textContent = "That didn't save. Try again.";
      stage = 'answered';
    }
  }

  // Clears the screen, so the next stop never opens with this one still showing.
  function leave() {
    $('playing').hidden = true;
    $('result').hidden = true;
    onLeave();
  }

  $('continue').addEventListener('click', next);
  $('leave').addEventListener('click', leave);
  $('result-done').addEventListener('click', leave);
  $('show-hint').addEventListener('click', () => {
    $('hint').textContent = question.hint;
    $('hint').hidden = false;
    $('show-hint').hidden = true;
  });

  document.addEventListener('keydown', (event) => {
    if ($('stop').hidden || event.ctrlKey || event.metaKey || event.altKey) return;
    // Holding a key down must not answer and then skip the explanation.
    if (event.repeat) {
      if (event.key === 'Enter' || event.key === ' ') event.preventDefault();
      return;
    }
    if (/^[1-4]$/.test(event.key)) {
      $('options').querySelectorAll('button')[event.key - 1]?.click();
    } else if (event.key === 'Enter' && !event.target.closest('button')) {
      // A focused button already responds to Enter by itself.
      if (stage === 'answered') next();
      else if (stage === 'over' && !$('result').hidden) leave();
    }
  });

  return { open };
}
