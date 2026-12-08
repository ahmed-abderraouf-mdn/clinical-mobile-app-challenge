/**
 * Builds an id for a new clinical note. The client stores whatever id we give
 * it, so a timestamp plus a random suffix is enough to stay unique locally.
 */
export const createNoteId = (): string =>
  `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
