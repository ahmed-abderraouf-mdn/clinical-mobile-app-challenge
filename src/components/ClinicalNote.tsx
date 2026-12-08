import { FC, memo } from "react";
import { StyleSheet, Text, View } from "react-native";

import { ClinicalNote as ClinicalNoteType } from "@/data";
import Field from "./Field";
import { resolveNoteTypeName } from "@/utils/noteType";
import { colors, fontSize, radius, spacing } from "@/theme/tokens";
import { NOTE_LABELS } from "@/constants/constants";

interface Props {
  note: ClinicalNoteType;
}

/** One note card. Grouped so a screen reader announces it as a single item. */
const ClinicalNote: FC<Props> = ({ note }) => (
  <View style={styles.card} accessible accessibilityRole="text">
    <Text style={styles.type}>{`"${resolveNoteTypeName(note.type)}"`}</Text>

    <Field label={NOTE_LABELS.noteId} value={note.id} />
    <Field label={NOTE_LABELS.date} value={note.date} />
    <Field label={NOTE_LABELS.noteText} value={note.noteText} />
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.lg,
  },
  type: {
    fontSize: fontSize.heading,
    fontWeight: "bold",
    color: colors.text,
    marginBottom: spacing.sm,
  },
});

// Memoised: FlashList recycles rows, so unchanged notes should not re-render.
export default memo(ClinicalNote);
