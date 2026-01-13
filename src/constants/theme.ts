export const PALETTE = {
  primary: "#007AFF",
  secondary: "#5856D6",
  white: "#FFFFFF",
  black: "#000000",
  error: "#FF3B30",
  success: "#34C759",
  warning: "#FF9500",

  // Industrial specific
  industrialSlate: "#2C3E50",
  industrialBlue: "#34495E",
  industrialOrange: "#E67E22",

  // Grays
  gray100: "#F2F2F7",
  gray200: "#E5E5EA",
  gray300: "#D1D1D6",
  gray400: "#C7C7CC",
  gray500: "#AEAEB2",
  gray600: "#8E8E93",
  gray700: "#636366",
  gray800: "#48484A",
  gray900: "#3A3A3C",
};

export const SPACING = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const FONT_SIZES = {
  xs: 12,
  s: 14,
  m: 16,
  l: 18,
  xl: 24,
  xxl: 32,
};

export const lightTheme = {
  mode: "light",
  colors: {
    background: "#FFFFFF",
    surface: "#F2F2F7",
    text: "#1C1C1E",
    textSecondary: "#8E8E93",
    border: "#C7C7CC",
    primary: PALETTE.primary,
    secondary: PALETTE.secondary,
    error: PALETTE.error,
    success: PALETTE.success,
    warning: PALETTE.warning,

    // Industrial accents
    accent: PALETTE.industrialOrange,
    industrialBackground: PALETTE.white, // In light mode, industrial feel is cleaner
    cardBackground: "#FFFFFF",
    tabBackground: "#FFFFFF",
    inputBackground: "#F2F2F7",
    inputBorder: "#E5E5EA",
    industrialBlue: PALETTE.industrialBlue,
  },
};

export const darkTheme = {
  mode: "dark",
  colors: {
    background: "#000000", // Deep black for OLED
    surface: PALETTE.industrialSlate,
    text: "#FFFFFF",
    textSecondary: "#8E8E93",
    border: "#3A3A3C",
    primary: PALETTE.primary,
    secondary: PALETTE.secondary,
    error: PALETTE.error,
    success: PALETTE.success,
    warning: PALETTE.warning,

    // Industrial accents
    accent: PALETTE.industrialOrange,
    industrialBackground: PALETTE.industrialSlate,
    cardBackground: "rgba(255, 255, 255, 0.05)",
    tabBackground: "rgba(20, 20, 20, 0.92)",
    inputBackground: "#2b2b2bff",
    inputBorder: "rgba(255, 255, 255, 0.1)",
    industrialBlue: PALETTE.industrialBlue,
  },
};

export type Theme = typeof lightTheme;
