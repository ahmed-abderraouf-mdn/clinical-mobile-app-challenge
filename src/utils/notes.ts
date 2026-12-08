import { ClinicalNote } from "@/data";

/** Sorts notes oldest first, so a newly added note lands at the bottom. */
export const sortNotesByDate = (notes: ClinicalNote[]): ClinicalNote[] =>
  [...notes].sort((a, b) => a.date.localeCompare(b.date));
