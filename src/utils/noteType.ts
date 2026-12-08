/**
 * Returns a note type's display name, whether it arrives as a string or an
 * object. Seed notes store `"Admission Note"`; notes added in the app store
 * `{ id, name }`.
 */
export const resolveNoteTypeName = (type: unknown): string => {
  if (typeof type === "string") return type;

  if (type && typeof type === "object" && "name" in type) {
    return String((type as { name: unknown }).name);
  }

  return "";
};