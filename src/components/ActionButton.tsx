import { FC } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { colors, fontSize, MIN_TOUCH_TARGET, spacing } from "@/theme/tokens";

interface Props {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  accessibilityHint?: string;
}

const ActionButton: FC<Props> = ({
  title,
  onPress,
  disabled = false,
  accessibilityHint,
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    accessibilityRole="button"
    accessibilityLabel={title}
    accessibilityHint={accessibilityHint}
    accessibilityState={{ disabled }}
    style={({ pressed }) => [styles.button, pressed && styles.pressed]}
  >
    <Text style={[styles.label, disabled && styles.disabled]}>{title}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  button: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  label: {
    color: colors.primary,
    fontSize: fontSize.action,
    textAlign: "center",
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.6,
  },
});

export default ActionButton;
