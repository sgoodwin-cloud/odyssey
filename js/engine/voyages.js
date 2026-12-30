// Works out what to do when a device with a voyage signs in to one online.

export const sortRecords = (records) => {
  const voyage = { answers: [], stops: [], seas: [], cards: [], settings: [] };
  for (const { kind, data } of records) voyage[kind]?.push(data);
  return voyage;
};

export const hasPlayed = ({ answers, stops, seas, cards }) =>
  answers.length + stops.length + seas.length + cards.length > 0;

// Returns 'combine', 'replace', or 'ask' if the player has to choose.
export function howToConnect(here, online) {
  if (!hasPlayed(online)) return 'combine';
  // Nothing but settings here, so the voyage online takes over.
  if (!hasPlayed(here)) return 'replace';
  const known = new Set(online.stops.map(({ id }) => id));
  return here.stops.some(({ id }) => known.has(id)) ? 'combine' : 'ask';
}

// What the player sees when choosing between two voyages.
export function describeVoyage({ stops }) {
  return {
    stops: stops.filter(({ finishedAt }) => finishedAt).length,
    lastPlayed: Math.max(0, ...stops.map(({ updatedAt }) => updatedAt)),
  };
}
