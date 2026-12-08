/**
 * Formats a Date as YYYY-MM-DD, the shape every date in the mock data uses.
 * Built from local parts rather than toISOString(), which shifts to UTC and can
 * land on the wrong day.
 */
export const formatDate = (date: Date): string => {
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
};
