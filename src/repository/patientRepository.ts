import client from "@/client";
import { ClinicalNote, PatientData } from "@/data";
import { getAddedNotes, saveAddedNote } from "@/storage/addedNotes";
import { sortNotesByDate } from "@/utils/notes";

/**
 * The only module that talks to the mock client.
 */

/** Fetches the active patient, with locally added notes merged and sorted. */
export const fetchPatient = async (): Promise<PatientData | null> => {
  const patients = await client.fetchPatientData();
  const patient = patients[0];

  if (!patient) return null;

  const added = await getAddedNotes(patient.id);
  const byId = new Map<string, ClinicalNote>();

  for (const note of [...patient.clinicalNotes, ...added]) {
    byId.set(note.id, note);
  }

  return { ...patient, clinicalNotes: sortNotesByDate([...byId.values()]) };
};

/** Saves a note to the client and mirrors it locally so it survives a restart. */
export const addNote = async (
  patientId: string,
  note: ClinicalNote
): Promise<void> => {
  await client.addNewClinicalNote(patientId, note);
  await saveAddedNote(patientId, note);
};

/** Fetches the note types available when creating a note. */
export const fetchNoteTypes = () => client.fetchClinicalNoteTypes();
