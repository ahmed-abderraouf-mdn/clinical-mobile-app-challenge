export const PATIENT_LABELS = {
  patientId: "Patient ID",
  age: "Age",
  gender: "Gender",
  dateOfAdmission: "Date of Admission",
  admittingPhysician: "Admitting Physician",
  nurse: "Nurse",
  clinic: "Clinic",
} as const;

export const DISCHARGE_LABELS = {
  heading: "Discharge Summary",
  date: "Date",
  diagnosis: "Diagnosis",
  medication: "Medication",
  instructions: "Instructions",
} as const;

export const PATIENT_INFO_SCREEN = {
  loadError: "Unable to load patient data",
  noPatient: "No patient found.",
  readMore: "Read more",
  readMoreHint: "Opens the full discharge summary",
} as const;

export const DISCHARGE_SUMMARY_SCREEN = {
  noSummary: "No discharge summary found.",
} as const;

export const HOME_SCREEN = {
  patientInfo: "Patient Information",
  clinicalNotes: "Clinical Notes",
  patientInfoHint: "Opens the patient record and discharge summary",
  clinicalNotesHint: "Opens the list of clinical notes",
} as const;

export const NOTE_LABELS = {
  noteId: "Note ID",
  date: "Date",
  noteText: "Note Text",
} as const;

export const CLINICAL_NOTES_SCREEN = {
  noNotes: "No clinical notes recorded.",
  addNew: "Add New Clinical Note",
  addNewHint: "Opens the form to record a new note",
} as const;

export const ADD_NOTE_SCREEN = {
  title: "Add New Clinical Note",
  patientId: "Patient ID:",
  noteType: "Note Type:",
  date: "Date:",
  noteText: "Note Text:",
  datePlaceholder: "Select date",
  noteTextPlaceholder: "Enter note text",
  dateHint: "Opens a date picker",
  doneDate: "Done",
  submit: "Add Note",
  cancel: "Cancel",
  loadError: "Unable to load note types",
  saveError: "Unable to save the note",
} as const;

export const SCREEN_TITLES = {
  home: "Health Clinic",
  patientInfo: "Patient Information",
  dischargeSummary: "Discharge Summary",
  clinicalNotes: "Clinical Notes",
} as const;

export const COMMON = {
  back: "Back",
  retry: "Retry",
  loading: "Loading",
} as const;

export const MEDICATION_SEPARATOR = ", ";

// Characters of the discharge instructions shown before "Read more".
export const DISCHARGE_PREVIEW_LENGTH = 90;
