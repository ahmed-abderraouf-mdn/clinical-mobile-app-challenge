# Clinical Notes App

Mobile app for the Medfar coding challenge, built with Expo and React Native.

## Requirements

- Node 20 or newer (Node 22 LTS recommended)
- npm
- The **Expo Go** app on your phone, or Xcode / Android Studio for a dev build

## Install

```sh
cd app-clinical-notes
npm install
```

## Run

```sh
npx expo start
```

Scan the QR code with Expo Go (camera on iOS, the Expo Go app on Android).

**Expo Go is enough.** The app uses only libraries already bundled in Expo Go, so no
custom native build is needed to review it. It has been tested on both iOS and Android.

If imports fail right after pulling, Metro is holding an old cache:

```sh
npx expo start --clear
```

## Dev build (optional)

Only needed if you want to run it outside Expo Go.

```sh
npx expo run:ios       # needs Xcode
npx expo run:android   # needs Android Studio
```

## Other commands

```sh
npm test          # run the unit tests
npm run typecheck # TypeScript, no emit
npm run doctor    # check dependencies against the SDK
```

Note: `npm run typecheck` reports one error in `src/data/index.test.ts`. That file was
provided and is inside the frozen folder, so it was left untouched. It does not affect
the build, since Metro compiles with Babel and does not typecheck.

## Documentation

[`architecture.pdf`](./architecture.pdf) explains the architecture, the choices made, and
how AI was used.

---

# Medfar Mobile Coding Challenge

This repository contains the Mobile Code Challenge for Medfar Clinical Solution. It includes a mock data Client that you will use for the challenge and all the assets exported from Figma.

Additionally, there is a React Native project with Expo and TypeScript already set up for your convenience. If you are comfortable with this setup, feel free to use it for the challenge. However, if you prefer to use your own setup, you are welcome to do so. The main goal is to complete the Mobile Code Challenge using either the provided setup or your preferred one. Good luck!

## Goals

As part of the Medfar mobile app development, you have been assigned to implement the following flows:

1. Display Patient Information
2. Display Discharge Summary
3. Display a List of Clinical Notes
4. Enable Users to Add New Clinical Notes

To achieve this, the design team has provided the necessary screens on Figma, which can be accessed using the following link: [Figma Screens](https://www.figma.com/file/jPSwbel14b00bbboVn79wW/Clinical-Notes-App?type=design&mode=design&t=b7XxuZHwFdzvugHN-1).

The application should use the default font of the operating system. Icon/Images assets are available in the `src/assets` directory. If you are using this repository, you can directly import the files.

Your colleagues have already created a mock data client to facilitate the development of these screens. The mock client allows you to fetch data without relying on real server communications, making future migration easier.

If you are using this repository, you can import the mock data client from `src/data`. Alternatively, if you prefer to use your own setup, you can copy the `lib/` directory and import it accordingly.

Your task is to implement the specified flows using the provided design and mock data client, ensuring a smooth and user-friendly experience for Medfar's mobile app users. Happy coding!

The mock client exposes the following interface:

```tsx
export default class Client {
  fetchPatientData(opts?: FetchParams): Promise<PatientData[]>;

  fetchClinicalNoteTypes(): Promise<ClinicalNoteType[]>;

  addNewClinicalNote(
    patientId: string,
    clinicalNote: ClinicalNote
  ): Promise<void>;
}

interface FetchParams {
  offset?: number;
  limit?: number;
  cursor?: string | null;
}

export interface ClinicalNote {
  id: string;
  date: string;
  type: ClinicalNoteType;
  noteText: string;
}

export interface ClinicalNoteType {
  id: string;
  name: string;
}

export interface DischargeSummary {
  date: string;
  diagnosis: string;
  medication: string[];
  instructions: string;
}

export interface PatientData {
  id: string;
  name: string;
  age: number;
  gender: string;
  dateOfAdmission: string;
  admittingPhysician: string;
  dischargeSummary: DischargeSummary;
  nurse: string;
  clinic: string;
  clinicalNotes: ClinicalNote[];
}
```

## Suggested milestones

### Set Up Project and Environment

Use the provided project OR set up your own preferred project structure.
Install necessary dependencies like React Navigation, Async Storage, etc.
Verify that the development environment is set up correctly and running smoothly.

### Mock Data Client Integration

If you decide to use your own set up, remember to import the mock data Client into the project from `lib` directory.
Ensure the client can fetch patient data and clinical note types successfully.
Use console.log statements to verify that the data is being fetched correctly.

### Display Patient Info Screen

The task is to create a screen that shows patient information by fetching data using the mock data client and displaying it on the screen.

### Display Discharge Summary Screen

Create a separate screen/Component to display the discharge summary.
Fetch the required data from the mock data client and display it on the screen.
Implement the UI design for the discharge summary screen.

### Display Clinical Notes List Screen

Create a screen to display the list of clinical notes for a patient.
Fetch the clinical notes data from the mock data client and display them in a list.
Implement the UI design for the clinical notes list screen.
Add New Clinical Note Screen

### Create a screen that allows the user to add a new clinical note for a patient

Implement the form to input clinical note details (type, date, note text).
Use the `addNewClinicalNote` method from the mock data client to save the new note.

### Navigation and Routing

Set up React Navigation to navigate between screens in the app.
Implement proper routing so the user can navigate between patient info, discharge summary, clinical notes list, and add new clinical note screens.

### Styling and Theming

The provided Figma design includes all the necessary data, but you have the freedom to update the layout as you prefer, as long as it presents all the required information.

## Delivering the results

- Test the app on different devices and screen sizes to ensure responsiveness.
- Debug and fix any issues that may arise during testing.
- Documentation and Refactoring

Ensure the code is well-documented and easy to understand.

Refactor and optimize the code as needed to improve maintainability and performance.

### Final Review and Polish

Conduct a final review of the app to ensure all requirements are met.
Polish the app and make any final adjustments before submission.

If you used `git` throughout the development of the challenge, please bundle
the git repository used to develop the solution:

```sh
git bundle create medfar-challenge.gitbundle --all
```

If you haven't created a repository to develop the challenge, please either
create and use the bundling command above or compress the files to a `zip`
file. Make sure to _not_ include `node_modules` in the zip files.

When the final file is ready, send it back to the recruiter through e-mail.
