// The Cards screen: every myth card, with a placeholder where there's no picture yet.
import { element } from './element.js';
import { CARDS } from './theme/cards.js';

const $ = (id) => document.getElementById(id);

function pictureFor({ id, picture }) {
  if (!picture) return element('div', 'myth-picture to-come', element('span', '', 'Picture coming soon'));
  const image = element('img', 'myth-picture');
  image.loading = 'lazy';
  image.width = 640;
  image.height = 640;
  image.alt = picture;
  image.src = `cards/${id}.webp`;
  return image;
}

export function showCards() {
  $('card-list').replaceChildren(...CARDS.map((card) => {
    const item = element('li', card.gold ? 'myth-card gold' : 'myth-card', pictureFor(card), element('h2', '', card.name));
    if (card.gold) item.append(element('p', '', 'Gold card'));
    return item;
  }));
}
