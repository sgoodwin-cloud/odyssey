// The Topics screen: how well the player knows each one.
import { element } from './element.js';
import { SUBJECTS } from './theme/greek.js';

const $ = (id) => document.getElementById(id);

export function showTopics(form) {
  $('topic-list').replaceChildren(...[...form].map(([subject, { rating }]) =>
    element('li', '', element('span', '', SUBJECTS[subject]), element('strong', '', String(rating)))));
}
