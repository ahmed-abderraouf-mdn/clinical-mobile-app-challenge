import { FC } from "react";
import { StyleSheet, Text, View } from "react-native";

import { DischargeSummary as DischargeSummaryData } from "@/data";
import Field from "./Field";
import { truncate } from "@/utils/text";
import { colors, fontSize, spacing } from "@/theme/tokens";
import {
  DISCHARGE_LABELS,
  DISCHARGE_PREVIEW_LENGTH,
  MEDICATION_SEPARATOR,
} from "@/constants/constants";

interface Props {
  summary: DischargeSummaryData;
  /** When true, shows only the date, diagnosis and a clipped instructions line. */
  preview?: boolean;
}

/** The discharge summary, either in full or clipped for the patient screen. */
const DischargeSummary: FC<Props> = ({ summary, preview = false }) => (
  <View>
    <Text style={styles.heading}>{DISCHARGE_LABELS.heading}</Text>

    <Field label={DISCHARGE_LABELS.date} value={summary.date} />
    <Field label={DISCHARGE_LABELS.diagnosis} value={summary.diagnosis} />

    {!preview && (
      <Field
        label={DISCHARGE_LABELS.medication}
        value={summary.medication.join(MEDICATION_SEPARATOR)}
      />
    )}

    <Field
      label={DISCHARGE_LABELS.instructions}
      value={
        preview
          ? truncate(summary.instructions, DISCHARGE_PREVIEW_LENGTH)
          : summary.instructions
      }
    />
  </View>
);

const styles = StyleSheet.create({
  heading: {
    fontSize: fontSize.heading,
    fontWeight: "bold",
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
});

export default DischargeSummary;
