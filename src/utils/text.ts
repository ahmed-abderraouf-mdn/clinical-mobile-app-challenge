// Shortens text to a maximum length, breaking on a word boundary where possible.
export const truncate = (text: string, length: number): string => {
  if (text.length <= length) return text;

  const clipped = text.slice(0, length);
  const lastSpace = clipped.lastIndexOf(" ");

  return `${clipped.slice(0, lastSpace > 0 ? lastSpace : length).trimEnd()}…`;
};
