// The words the player sees for topics, laurels and the Hydra.
export const SUBJECTS = {
  gods: 'Gods and goddesses',
  monsters: 'Monsters and creatures',
  heroes: 'Heroes and quests',
  tales: 'Myths and tales',
  space: 'Space and the solar system',
};

// The topics on the main voyage. Space waits for Urania's Isle.
export const VOYAGE_SUBJECTS = ['gods', 'monsters', 'heroes', 'tales'];

export const DIFFICULTIES = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export const titleFor = (captain) => `${captain}'s Odyssey`;

// The message for a finished stop, by how many laurels it won.
export const STOP_MESSAGES = {
  3: 'Fair winds!',
  2: 'Steady sailing',
  1: 'Rough seas, but you made it',
};

export const laurelCount = (laurels) => `${laurels} ${laurels === 1 ? 'laurel' : 'laurels'}`;

const DAY = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

export const dayName = (day) => DAY.format(new Date(`${day}T12:00:00`));

export const headCount = (heads) => `${heads} Hydra ${heads === 1 ? 'head' : 'heads'}`;

// What happens to a question next. state comes from the rematch rules.
export function hydraNews(state, correct, wasHead) {
  if (!correct) {
    return wasHead
      ? `This Hydra head got away. You can face it again from ${dayName(state.due)}.`
      : `A Hydra head has grown. You can face it from ${dayName(state.due)}.`;
  }
  if (!wasHead) return '';
  return state.stage === 'mastered'
    ? "Sealed! This head won't grow back."
    : `Stunned! It will be back one last time, from ${dayName(state.due)}.`;
}
