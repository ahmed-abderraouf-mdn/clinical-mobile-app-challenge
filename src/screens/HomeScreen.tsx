import { FC } from "react";
import { StyleSheet, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import ActionButton from "@/components/ActionButton";
import { RootStackParamList } from "@/navigation/types";
import { colors, spacing } from "@/theme/tokens";
import { MAX_CONTENT_WIDTH } from "@/theme/responsive";
import { HOME_SCREEN } from "@/constants/constants";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen: FC<Props> = ({ navigation }) => (
  <View style={styles.container}>
    <View style={styles.action}>
      <ActionButton
        title={HOME_SCREEN.patientInfo}
        onPress={() => navigation.navigate("PatientInfo")}
        accessibilityHint={HOME_SCREEN.patientInfoHint}
      />
    </View>

    <View style={styles.action}>
      <ActionButton
        title={HOME_SCREEN.clinicalNotes}
        onPress={() => navigation.navigate("ClinicalNotes")}
        accessibilityHint={HOME_SCREEN.clinicalNotesHint}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: spacing.xl,
    width: "100%",
    maxWidth: MAX_CONTENT_WIDTH,
    alignSelf: "center",
    backgroundColor: colors.surface,
  },
  action: {
    marginBottom: spacing.lg,
  },
});

export default HomeScreen;
