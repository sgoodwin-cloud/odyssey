// The Topics screen: how well the player knows each one.
import { element } from './element.js';
import { SUBJECTS, VOYAGE_SUBJECTS } from './theme/greek.js';

const $ = (id) => document.getElementById(id);

export function showTopics(form) {
  $('topic-list').replaceChildren(...VOYAGE_SUBJECTS.map((subject) => {
    const { rating } = form.get(subject);
    const bar = element('span', 'bar-track', element('span', 'bar-fill'));
    bar.firstChild.style.width = `${rating}%`;
    return element('li', '', element('span', '', SUBJECTS[subject]), element('strong', '', String(rating)), bar);
  }));
}
