import {
  createContext,
  FC,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import { ClinicalNote, PatientData } from "@/data";
import {
  addNote as addNoteToStore,
  fetchPatient,
} from "@/repository/patientRepository";
import { sortNotesByDate } from "@/utils/notes";
import { PATIENT_INFO_SCREEN } from "@/constants/constants";

interface PatientContextValue {
  patient: PatientData | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  addNote: (note: ClinicalNote) => Promise<void>;
}

const PatientContext = createContext<PatientContextValue | null>(null);

/**
 * Fetches the patient once and shares it with every screen.
 *
 * In the first implementation each screen fetched the same patient itself,
 * so a single pass through the app made four calls
 */
export const PatientProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [patient, setPatient] = useState<PatientData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      setPatient(await fetchPatient());
    } catch (e) {
      setError(e instanceof Error ? e.message : PATIENT_INFO_SCREEN.loadError);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  // Saves a note, then folds it into the cached patient so no refetch is needed.
  const addNote = useCallback(
    async (note: ClinicalNote) => {
      if (!patient) return;

      await addNoteToStore(patient.id, note);

      setPatient((current) =>
        current
          ? {
              ...current,
              clinicalNotes: sortNotesByDate([...current.clinicalNotes, note]),
            }
          : current,
      );
    },
    [patient],
  );

  return (
    <PatientContext.Provider
      value={{ patient, loading, error, reload, addNote }}
    >
      {children}
    </PatientContext.Provider>
  );
};

/** Reads the shared patient state. Throws if used outside the provider. */
export const usePatient = (): PatientContextValue => {
  const context = useContext(PatientContext);

  if (!context) {
    throw new Error("usePatient must be used within a PatientProvider");
  }

  return context;
};
