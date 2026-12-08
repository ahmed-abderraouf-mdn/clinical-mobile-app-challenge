import { FC } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import DischargeSummary from "@/components/DischargeSummary";
import ScreenState from "@/components/ScreenState";
import { usePatient } from "@/state/PatientProvider";
import { colors, fontSize, radius, spacing } from "@/theme/tokens";
import { MAX_CONTENT_WIDTH } from "@/theme/responsive";
import { DISCHARGE_SUMMARY_SCREEN } from "@/constants/constants";

/**
 * Shows the full discharge summary.
 * Reads the patient already in shared state, 
 * so opening this screen costs no extra call
 */
const DischargeSummaryScreen: FC = () => {
  const { patient, loading, error, reload } = usePatient();
  const summary = patient?.dischargeSummary ?? null;

  return (
    <ScreenState loading={loading} error={error} onRetry={reload}>
      {summary ? (
        <ScrollView
          style={styles.screen}
          contentContainerStyle={styles.content}
        >
          <View style={styles.card}>
            <DischargeSummary summary={summary} />
          </View>
        </ScrollView>
      ) : (
        <View style={styles.centered}>
          <Text style={styles.message}>
            {DISCHARGE_SUMMARY_SCREEN.noSummary}
          </Text>
        </View>
      )}
    </ScreenState>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.lg,
    // Keeps lines readable on tablets and in landscape.
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.xl,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },
  message: {
    fontSize: fontSize.body,
    color: colors.text,
    textAlign: "center",
  },
});

export default DischargeSummaryScreen;
