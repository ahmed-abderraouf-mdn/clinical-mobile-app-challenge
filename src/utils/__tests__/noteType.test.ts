import { resolveNoteTypeName } from "@/utils/noteType";

describe("resolveNoteTypeName", () => {
  it("reads the seed data's plain string", () => {
    expect(resolveNoteTypeName("Admission Note")).toBe("Admission Note");
  });

  it("reads the name from the object the client's types promise", () => {
    expect(resolveNoteTypeName({ id: "CN001", name: "Admission Note" })).toBe(
      "Admission Note"
    );
  });

  it("returns an empty string for anything unrecognised", () => {
    // A malformed note should still render rather than crash the list.
    expect(resolveNoteTypeName(null)).toBe("");
    expect(resolveNoteTypeName(undefined)).toBe("");
    expect(resolveNoteTypeName({ id: "CN001" })).toBe("");
  });
});
