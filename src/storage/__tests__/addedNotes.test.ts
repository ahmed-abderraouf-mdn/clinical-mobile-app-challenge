import AsyncStorage from "@react-native-async-storage/async-storage";

import { ClinicalNote } from "@/data";
import { getAddedNotes, saveAddedNote } from "@/storage/addedNotes";

const note: ClinicalNote = {
  id: "note-1",
  date: "2023-07-20",
  type: { id: "CN002", name: "Progress Note" },
  noteText: "Recovering well.",
};

describe("addedNotes storage", () => {
  beforeEach(() => AsyncStorage.clear());

  it("returns a saved note, which is what survives the client's reseed", () => {
    return saveAddedNote("patient-1", note)
      .then(() => getAddedNotes("patient-1"))
      .then((notes) => expect(notes).toEqual([note]));
  });

  it("keeps patients separate and survives corrupt data", async () => {
    await saveAddedNote("patient-1", note);
    expect(await getAddedNotes("patient-2")).toEqual([]);

    await AsyncStorage.setItem("app.addedClinicalNotes", "not json");
    expect(await getAddedNotes("patient-1")).toEqual([]);
  });
});
