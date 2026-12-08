import { FC } from "react";
import { StyleSheet, Text, View } from "react-native";
import { FlashList } from "@shopify/flash-list";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import ClinicalNote from "@/components/ClinicalNote";
import ActionButton from "@/components/ActionButton";
import ScreenState from "@/components/ScreenState";
import { usePatient } from "@/state/PatientProvider";
import { RootStackParamList } from "@/navigation/types";
import { colors, fontSize, spacing } from "@/theme/tokens";
import { MAX_CONTENT_WIDTH } from "@/theme/responsive";
import { CLINICAL_NOTES_SCREEN } from "@/constants/constants";

type Props = NativeStackScreenProps<RootStackParamList, "ClinicalNotes">;

/**
 * Lists the patient's notes from shared state.
 *
 * FlashList renders only the rows on screen plus a buffer and recycles them, so
 * the whole array can be passed straight through.
 */
const ClinicalNotesScreen: FC<Props> = ({ navigation }) => {
  const { patient, loading, error, reload } = usePatient();
  const insets = useSafeAreaInsets();

  return (
    <ScreenState loading={loading} error={error} onRetry={reload}>
      <View style={styles.container}>
        <FlashList
          data={patient?.clinicalNotes ?? []}
          keyExtractor={(note) => note.id}
          renderItem={({ item }) => <ClinicalNote note={item} />}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.content}
          ListEmptyComponent={
            <Text style={styles.message}>{CLINICAL_NOTES_SCREEN.noNotes}</Text>
          }
        />

        <View style={[styles.footer, { paddingBottom: insets.bottom }]}>
          <ActionButton
            title={CLINICAL_NOTES_SCREEN.addNew}
            onPress={() =>
              patient && navigation.navigate("AddClinicalNote", {
                patientId: patient.id,
              })
            }
            disabled={!patient}
            accessibilityHint={CLINICAL_NOTES_SCREEN.addNewHint}
          />
        </View>
      </View>
    </ScreenState>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.lg,
  },
  separator: {
    height: spacing.lg,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingTop: spacing.sm,
  },
  message: {
    fontSize: fontSize.body,
    color: colors.text,
    textAlign: "center",
  },
});

export default ClinicalNotesScreen;
