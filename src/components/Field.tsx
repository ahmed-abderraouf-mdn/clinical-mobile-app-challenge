import { FC } from "react";
import { StyleSheet, Text } from "react-native";

import { colors, fontSize, spacing } from "@/theme/tokens";

interface Props {
  label: string;
  value: string;
}

// A "Label: value" line. The label nests inside the value's Text so both wrap as one paragraph
const Field: FC<Props> = ({ label, value }) => (
  <Text style={styles.field}>
    <Text style={styles.label}>{label}: </Text>
    {value}
  </Text>
);

const styles = StyleSheet.create({
  field: {
    fontSize: fontSize.body,
    // Derived from the font so it follows the scaled size.
    lineHeight: Math.round(fontSize.body * 1.45),
    color: colors.text,
    marginBottom: spacing.xs,
  },
  label: {
    fontWeight: "bold",
  },
});

export default Field;
