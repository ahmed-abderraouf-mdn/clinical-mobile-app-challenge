// Route names and their params.
export type RootStackParamList = {
  Home: undefined;
  PatientInfo: undefined;
  DischargeSummary: undefined;
  ClinicalNotes: undefined;
  AddClinicalNote: { patientId: string };
};
