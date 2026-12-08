declare const _default: {
    id: string;
    name: string;
    age: number;
    gender: string;
    dateOfAdmission: string;
    admittingPhysician: string;
    dischargeSummary: {
        date: string;
        diagnosis: string;
        medication: string[];
        instructions: string;
    };
    nurse: string;
    clinic: string;
    clinicalNotes: {
        id: string;
        date: string;
        type: string;
        noteText: string;
    }[];
}[];
export default _default;
