import AsyncStorage from "@react-native-async-storage/async-storage";
import { ClinicalNote } from "@/data";

// New notes are saved here under our own key.
// The client wipes its own storage on every app start, so a copy is kept here
// and added back when we read. This key is never wiped.
const STORAGE_KEY = "app.addedClinicalNotes";

type NotesByPatient = Record<string, ClinicalNote[]>;

// Reads every locally added note, keyed by patient id.
const readAll = async (): Promise<NotesByPatient> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return {};

    return (JSON.parse(raw) as NotesByPatient) ?? {};
  } catch {
    return {};
  }
};

// Returns the notes added locally for one patient.
export const getAddedNotes = async (
  patientId: string,
): Promise<ClinicalNote[]> => {
  const all = await readAll();
  return all[patientId] ?? [];
};

// Records one added note so it outlives the client's reseed.
export const saveAddedNote = async (
  patientId: string,
  note: ClinicalNote,
): Promise<void> => {
  const all = await readAll();
  const existing = all[patientId] ?? [];

  all[patientId] = [...existing.filter((n) => n.id !== note.id), note];

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};
