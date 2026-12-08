import Client, {
  ClinicalNote,
  ClinicalNoteType,
  PatientData,
  randomFuzz,
} from "./";

import AsyncStorage from "@react-native-async-storage/async-storage";

const mockPatientData: PatientData[] = [
  {
    id: "d33ddc07-c051-4b7f-9999-c3eaf651a4c1",
    name: "John Doe",
    age: 32,
    gender: "Female",
    dateOfAdmission: "2023-07-15",
    admittingPhysician: "Dr. Michael Brown",
    dischargeSummary: {
      date: "2023-07-19",
      diagnosis: "Influenza A",
      medication: [
        "Oseltamivir 75 mg twice daily",
        "Acetaminophen 500 mg as needed for fever",
      ],
      instructions:
        "Patient advised to get plenty of rest and avoid contact with others to prevent spread of the infection.",
    },
    nurse: "Nurse Emily Clark",
    clinic: "ABC Medical Center",
    clinicalNotes: [
      {
        id: "3778b45b-fb29-4b9f-956a-f0207be20e6d",
        date: "2023-07-15",
        type: "Admission Note" as any,
        noteText:
          "Patient presented with high fever, cough, and fatigue. Suspected viral infection. Initial vitals: BP 120/80 mmHg, HR 85 bpm, RR 18 breaths/min, SpO2 96% on room air.",
      },
      {
        id: "d33ddc07-c051-4b7f-8cd6-c3eaf651a4c1",
        date: "2023-07-16",
        type: "Progress Note",
        noteText:
          "Patient's condition improved. Started on antiviral medication. Fever reduced, cough persists. No signs of respiratory distress.",
      },
      {
        id: "a99010b1-90d2-4af6-a57d-0cfdbda6ebca",
        date: "2023-07-17",
        type: "Lab Results",
        noteText:
          "Lab results show positive for influenza A. Continue antiviral treatment and supportive care.",
      },
      {
        id: "8557bfdf-189f-4f22-b4cd-08bc0713a033",
        date: "2023-07-18",
        type: "Consultation",
        noteText:
          "Infectious disease consult requested. Consultation scheduled for further evaluation and management.",
      },
      {
        id: "e9f9b5b2-1446-4da0-a7cc-9b8264b77a97",
        date: "2023-07-19",
        type: "Discharge Note",
        noteText:
          "Patient condition significantly improved. Discharged with instructions to rest, hydrate, and complete antiviral course. Follow-up appointment scheduled in one week.",
      },
    ],
  },
];

describe("Client", () => {
  let client: Client;

  beforeEach(() => {
    jest.clearAllMocks();
    client = new Client();
  });

  describe("resetState", () => {
    it("should set patientData and clinicalNoteTypes in AsyncStorage", async () => {
      await client.resetState();

      expect(AsyncStorage.setItem).toHaveBeenCalledTimes(4);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        "patientData",
        JSON.stringify(mockPatientData)
      );
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        "clinicalNoteTypes",
        JSON.stringify(mockPatientData)
      );
    });
  });

  describe("fetchPatientData", () => {
    it("should fetch patient data from AsyncStorage", async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
        JSON.stringify(mockPatientData)
      );

      const data = await client.fetchPatientData();

      expect(AsyncStorage.getItem).toHaveBeenCalledWith("patientData");
      expect(data).toEqual(mockPatientData);
    });

    it("should return an empty array if patient data is not available", async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);

      const data = await client.fetchPatientData();

      expect(data).toEqual([]);
    });
  });

  describe("addNewClinicalNote", () => {
    it("should add a new clinical note to the patient data", async () => {
      const patientId = "d33ddc07-c051-4b7f-9999-c3eaf651a4c1";
      const clinicalNote: ClinicalNote = {
        id: "note-id",
        date: "2023-07-22",
        type: { id: "CN001", name: "Admission Note" },
        noteText: "Test clinical note",
      };

      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
        JSON.stringify(mockPatientData)
      );

      await client.addNewClinicalNote(patientId, clinicalNote);

      const updatedPatientData: PatientData[] = JSON.parse(
        (AsyncStorage.setItem as jest.Mock).mock.calls[0][1]
      );

      const patient = updatedPatientData.find((p) => p.id === patientId);
      expect(patient?.clinicalNotes).toContainEqual(clinicalNote);
    });
  });

  describe("fetchClinicalNoteTypes", () => {
    it("should fetch clinical note types from AsyncStorage", async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(
        JSON.stringify(mockPatientData)
      );

      const data = await client.fetchClinicalNoteTypes();

      expect(AsyncStorage.getItem).toHaveBeenCalledWith("clinicalNoteTypes");
      expect(data).toEqual(mockPatientData);
    });

    it("should return an empty array if clinical note types are not available", async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(null);

      const data = await client.fetchClinicalNoteTypes();

      expect(data).toEqual([]);
    });
  });
});
