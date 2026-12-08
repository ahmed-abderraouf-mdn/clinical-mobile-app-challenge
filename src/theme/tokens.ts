import { scale } from "./responsive";

export const colors = {
  primary: "#0062cc",
  surface: "#ffffff",

  background: "#f2f2f2",
  border: "#dcdcdc",
  text: "#111111",

  textMuted: "#595959",
  onPrimary: "#ffffff",

  headerBackground: "#007bff",
  danger: "#b00020",
} as const;

// Spacing and text are scaled to the screen, so small phones give more room to content 
export const spacing = {
  xs: scale(4),
  sm: scale(8),
  md: scale(12),
  lg: scale(16),
  xl: scale(24),
} as const;

export const radius = {
  md: 6,
  lg: 8,
} as const;

export const fontSize = {
  sm: scale(14),
  md: scale(15),
  body: scale(16),
  action: scale(17),
  heading: scale(20),
  title: scale(26),
} as const;

// Minimum touch target, per platform accessibility guidance
export const MIN_TOUCH_TARGET = 44;
