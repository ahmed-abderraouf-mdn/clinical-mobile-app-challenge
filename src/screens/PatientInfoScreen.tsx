import { FC } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import PatientInfo from "@/components/PatientInfo";
import ScreenState from "@/components/ScreenState";
import { usePatient } from "@/state/PatientProvider";
import { RootStackParamList } from "@/navigation/types";
import { colors, fontSize, spacing } from "@/theme/tokens";
import { MAX_CONTENT_WIDTH } from "@/theme/responsive";
import { PATIENT_INFO_SCREEN } from "@/constants/constants";

type Props = NativeStackScreenProps<RootStackParamList, "PatientInfo">;

// Shows the patient record from shared state
const PatientInfoScreen: FC<Props> = ({ navigation }) => {
  const { patient, loading, error, reload } = usePatient();

  return (
    <ScreenState loading={loading} error={error} onRetry={reload}>
      {patient ? (
        <ScrollView
          style={styles.screen}
          contentContainerStyle={styles.content}
        >
          <PatientInfo
            patient={patient}
            onReadMore={() => navigation.navigate("DischargeSummary")}
          />
        </ScrollView>
      ) : (
        <View style={styles.centered}>
          <Text style={styles.message}>{PATIENT_INFO_SCREEN.noPatient}</Text>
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

export default PatientInfoScreen;
