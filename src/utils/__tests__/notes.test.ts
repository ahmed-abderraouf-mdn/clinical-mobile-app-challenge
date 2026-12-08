import { ClinicalNote } from "@/data";
import { sortNotesByDate } from "@/utils/notes";

const note = (id: string, date: string): ClinicalNote => ({
  id,
  date,
  type: { id: "CN001", name: "Admission Note" },
  noteText: "",
});

describe("sortNotesByDate", () => {
  it("puts a back-dated note in date order, not at the end", () => {
    // addNewClinicalNote only appends, so insertion order alone is not enough.
    const sorted = sortNotesByDate([
      note("a", "2023-07-15"),
      note("c", "2023-07-19"),
      note("b", "2023-07-16"),
    ]);

    expect(sorted.map((n) => n.id)).toEqual(["a", "b", "c"]);
  });

  it("does not mutate the array it is given", () => {
    const original = [note("c", "2023-07-19"), note("a", "2023-07-15")];
    sortNotesByDate(original);

    expect(original.map((n) => n.id)).toEqual(["c", "a"]);
  });
});
