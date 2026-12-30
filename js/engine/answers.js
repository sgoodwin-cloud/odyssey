// The record kept for every answer. Rematches and topic knowledge are worked out from these.
export const MODES = ['stop', 'battle', 'den'];

// question is what the player saw: the original wording or its variant.
export function createAnswer({ questionId, question, chosen, usedVariant = false, mode, stopId, now = Date.now() }) {
  if (!questionId) throw new Error('An answer needs a question ID');
  if (!question.options.includes(chosen)) throw new Error(`"${chosen}" is not an option for ${questionId}`);
  if (!MODES.includes(mode)) throw new Error(`Unknown mode "${mode}"`);
  if (!stopId) throw new Error('An answer needs the ID of its stop, battle or den session');

  return {
    // Each question can only be answered once, even with the app open twice.
    id: `${stopId}:${questionId}`,
    questionId,
    answeredAt: now,
    chosen,
    correct: chosen === question.answer,
    usedVariant,
    mode,
    stopId,
  };
}
