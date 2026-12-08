"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const noteType_1 = __importDefault(require("./noteType"));
const patients_1 = __importDefault(require("./patients"));
const async_storage_1 = __importDefault(require("@react-native-async-storage/async-storage"));
const randomFuzz = () => new Promise((resolve, reject) => {
    const randomDelay = Math.random() * 3000;
    if (randomDelay < 500) {
        reject(new Error("A synthetic error happened"));
        return;
    }
    setTimeout(resolve, randomDelay);
});
const slice = (list, opts) => {
    if (opts.cursor) {
        const index = list.findIndex(({ id }) => id === opts.cursor);
        list.splice(0, index + 1);
    }
    else {
        if (opts.offset) {
            list.splice(0, opts.offset);
        }
    }
    if (opts.limit) {
        list.splice(opts.limit);
    }
};
class Client {
    constructor() {
        this.resetState();
    }
    async resetState() {
        async_storage_1.default.setItem("patientData", JSON.stringify(patients_1.default));
        async_storage_1.default.setItem("clinicalNoteTypes", JSON.stringify(noteType_1.default));
    }
    async fetchPatientData(opts) {
        await randomFuzz();
        console.log("Fetching patient data...");
        const data = await async_storage_1.default.getItem("patientData");
        if (!data) {
            return [];
        }
        const patientData = JSON.parse(data);
        if (!patientData) {
            return [];
        }
        if (opts) {
            slice(patientData, opts);
        }
        return patientData;
    }
    async addNewClinicalNote(patientId, clinicalNote) {
        await randomFuzz();
        console.log(`Adding new clinical note for patient with ID: ${patientId}`);
        const patientData = await this.fetchPatientData();
        const patientIndex = patientData.findIndex((patient) => patient.id === patientId);
        if (patientIndex === -1) {
            throw new Error("Patient not found");
        }
        const updatedPatient = Object.assign({}, patientData[patientIndex]);
        updatedPatient.clinicalNotes.push(clinicalNote);
        patientData[patientIndex] = updatedPatient;
        const updatedPatientData = JSON.stringify(patientData);
        await async_storage_1.default.setItem("patientData", updatedPatientData);
    }
    async fetchClinicalNoteTypes() {
        await randomFuzz();
        console.log("Fetching clinical note types...");
        const data = await async_storage_1.default.getItem("clinicalNoteTypes");
        if (!data) {
            return [];
        }
        const clinicalNoteTypes = JSON.parse(data);
        if (!clinicalNoteTypes) {
            return [];
        }
        return clinicalNoteTypes;
    }
}
exports.default = Client;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi9zcmMvZGF0YS9pbmRleC50c3giXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSwwREFBc0M7QUFDdEMsMERBQXFDO0FBRXJDLDhGQUFxRTtBQWtDckUsTUFBTSxVQUFVLEdBQUcsR0FBRyxFQUFFLENBQ3RCLElBQUksT0FBTyxDQUFDLENBQUMsT0FBTyxFQUFFLE1BQU0sRUFBRSxFQUFFO0lBQzlCLE1BQU0sV0FBVyxHQUFHLElBQUksQ0FBQyxNQUFNLEVBQUUsR0FBRyxJQUFJLENBQUM7SUFFekMsSUFBSSxXQUFXLEdBQUcsR0FBRyxFQUFFO1FBQ3JCLE1BQU0sQ0FBQyxJQUFJLEtBQUssQ0FBQyw0QkFBNEIsQ0FBQyxDQUFDLENBQUM7UUFDaEQsT0FBTztLQUNSO0lBRUQsVUFBVSxDQUFDLE9BQU8sRUFBRSxXQUFXLENBQUMsQ0FBQztBQUNuQyxDQUFDLENBQUMsQ0FBQztBQVFMLE1BQU0sS0FBSyxHQUFHLENBQStCLElBQU8sRUFBRSxJQUFpQixFQUFFLEVBQUU7SUFDekUsSUFBSSxJQUFJLENBQUMsTUFBTSxFQUFFO1FBQ2YsTUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLFNBQVMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxFQUFFLEVBQUUsRUFBRSxDQUFDLEVBQUUsS0FBSyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDN0QsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDLEVBQUUsS0FBSyxHQUFHLENBQUMsQ0FBQyxDQUFDO0tBQzNCO1NBQU07UUFDTCxJQUFJLElBQUksQ0FBQyxNQUFNLEVBQUU7WUFDZixJQUFJLENBQUMsTUFBTSxDQUFDLENBQUMsRUFBRSxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7U0FDN0I7S0FDRjtJQUVELElBQUksSUFBSSxDQUFDLEtBQUssRUFBRTtRQUNkLElBQUksQ0FBQyxNQUFNLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDO0tBQ3pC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