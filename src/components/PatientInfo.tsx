import { FC } from "react";
import { StyleSheet, Text, View } from "react-native";

import { PatientData } from "@/data";
import Field from "./Field";
import DischargeSummary from "./DischargeSummary";
import ActionButton from "./ActionButton";
import { colors, fontSize, radius, spacing } from "@/theme/tokens";
import { PATIENT_INFO_SCREEN, PATIENT_LABELS } from "@/constants/constants";

interface Props {
  patient: PatientData;
  onReadMore: () => void;
}

// The patient record, with a clipped discharge summary and a way to open it in full.
const PatientInfo: FC<Props> = ({ patient, onReadMore }) => (
  <View style={styles.card}>
    <Text style={styles.name} accessibilityRole="header">
      {patient.name}
    </Text>

    <Field label={PATIENT_LABELS.patientId} value={patient.id} />
    <Field label={PATIENT_LABELS.age} value={String(patient.age)} />
    <Field label={PATIENT_LABELS.gender} value={patient.gender} />
    <Field
      label={PATIENT_LABELS.dateOfAdmission}
      value={patient.dateOfAdmission}
    />
    <Field
      label={PATIENT_LABELS.admittingPhysician}
      value={patient.admittingPhysician}
    />
    <Field label={PATIENT_LABELS.nurse} value={patient.nurse} />
    <Field label={PATIENT_LABELS.clinic} value={patient.clinic} />

    {patient.dischargeSummary && (
      <>
        <DischargeSummary summary={patient.dischargeSummary} preview />
        <ActionButton
          title={PATIENT_INFO_SCREEN.readMore}
          onPress={onReadMore}
          accessibilityHint={PATIENT_INFO_SCREEN.readMoreHint}
        />
      </>
    )}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  name: {
    fontSize: fontSize.title,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.md,
  },
});

export default PatientInfo;
