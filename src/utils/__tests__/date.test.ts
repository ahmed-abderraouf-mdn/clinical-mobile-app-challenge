import { formatDate } from "@/utils/date";

describe("formatDate", () => {
  it("pads month and day to two digits", () => {
    expect(formatDate(new Date(2024, 0, 5))).toBe("2024-01-05");
  });

  it("keeps the local day late in the evening", () => {
    // toISOString() would roll this into the next day for any timezone ahead of
    // UTC, saving a note against the wrong date.
    expect(formatDate(new Date(2023, 6, 15, 23, 30))).toBe("2023-07-15");
  });
});
