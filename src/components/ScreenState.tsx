import { FC, ReactNode } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import ActionButton from "./ActionButton";
import { colors, fontSize, spacing } from "@/theme/tokens";
import { COMMON } from "@/constants/constants";

interface Props {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  children: ReactNode;
}

// Renders the loading and error states so no screen has to repeat them.
const ScreenState: FC<Props> = ({ loading, error, onRetry, children }) => {
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator
          size="large"
          color={colors.primary}
          accessibilityLabel={COMMON.loading}
        />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered} accessibilityLiveRegion="polite">
        <Text style={styles.message} accessibilityRole="alert">
          {error}
        </Text>
        <ActionButton title={COMMON.retry} onPress={onRetry} />
      </View>
    );
  }

  return <>{children}</>;
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  message: {
    fontSize: fontSize.body,
    color: colors.text,
    marginBottom: spacing.md,
    textAlign: "center",
  },
});

export default ScreenState;
