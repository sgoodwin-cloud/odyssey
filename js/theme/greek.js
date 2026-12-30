// The words the player sees for each topic and difficulty. Plain for now: the
// Greek look and wording arrive in Milestone 1.
export const SUBJECTS = {
  gods: 'Gods and goddesses',
  monsters: 'Monsters and creatures',
  heroes: 'Heroes and quests',
  tales: 'Myths and tales',
  space: 'Space and the solar system',
};

export const DIFFICULTIES = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

const DAY = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

export const dayName = (day) => DAY.format(new Date(`${day}T12:00:00`));

// What happens to a question next. state comes from the rematch rules.
export function rematchNews(state, correct, wasRematch) {
  if (!correct) return `You'll get another try from ${dayName(state.due)}.`;
  if (!wasRematch) return '';
  return state.stage === 'mastered'
    ? "You've mastered this one!"
    : `You won it back. There's one last check from ${dayName(state.due)}.`;
}
