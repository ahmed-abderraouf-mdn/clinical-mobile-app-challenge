import { Dimensions } from "react-native";

// Logical width of the device the design was drawn for.
const BASE_WIDTH = 375;

const { width, height } = Dimensions.get("window");

// The shortest side, so the breakpoints hold in landscape too.
const shortestSide = Math.min(width, height);

// Small phones (iPhone SE, older Androids) sit around 320-360pt.
export const isSmallDevice = shortestSide < 360;

// Tablets. Used to stop text lines stretching the full width.
export const isTablet = shortestSide >= 600;

//Scales a size to the screen width.
export const scale = (size: number, factor = 0.5): number => {
  const scaled = size + (size * (shortestSide / BASE_WIDTH) - size) * factor;

  return Math.round(Math.min(Math.max(scaled, size * 0.85), size * 1.2));
};

// Text stays readable when a line is not too long, so content is capped on tablets.
export const MAX_CONTENT_WIDTH = 640;
