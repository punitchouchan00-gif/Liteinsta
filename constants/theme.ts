import { Platform } from "react-native";

export const Colors = {
  light: {
    // Brand
    primary: "#3B82F6",
    primaryLight: "#60A5FA",
    primaryDark: "#2563EB",

    secondary: "#8B5CF6",
    accent: "#06B6D4",

    // Backgrounds
    background: "#F8FAFC",
    surface: "#FFFFFF",
    card: "#FFFFFF",

    // Text
    text: "#0F172A",
    textSecondary: "#64748B",
    textMuted: "#94A3B8",

    // UI
    border: "#E2E8F0",
    divider: "#CBD5E1",

    // Status
    success: "#22C55E",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#3B82F6",

    // Icons
    icon: "#64748B",

    // Tabs
    tabIconDefault: "#94A3B8",
    tabIconSelected: "#3B82F6",

    // Extra
    shadow: "#000000",
    overlay: "rgba(0,0,0,0.25)",
    disabled: "#CBD5E1",
    placeholder: "#94A3B8",
  },

  dark: {
    primary: "#60A5FA",
    primaryLight: "#93C5FD",
    primaryDark: "#3B82F6",

    secondary: "#A78BFA",
    accent: "#22D3EE",

    background: "#020617",
    surface: "#0F172A",
    card: "#1E293B",

    text: "#F8FAFC",
    textSecondary: "#CBD5E1",
    textMuted: "#94A3B8",

    border: "#334155",
    divider: "#475569",

    success: "#22C55E",
    warning: "#FBBF24",
    error: "#F87171",
    info: "#60A5FA",

    icon: "#CBD5E1",

    tabIconDefault: "#64748B",
    tabIconSelected: "#60A5FA",

    shadow: "#000000",
    overlay: "rgba(0,0,0,0.6)",
    disabled: "#475569",
    placeholder: "#64748B",
  },

  ocean: {
    primary: "#0EA5E9",
    secondary: "#0284C7",
    accent: "#38BDF8",
    background: "#E0F2FE",
    surface: "#FFFFFF",
    text: "#082F49",
  },

  forest: {
    primary: "#16A34A",
    secondary: "#15803D",
    accent: "#22C55E",
    background: "#F0FDF4",
    surface: "#FFFFFF",
    text: "#14532D",
  },

  sunset: {
    primary: "#F97316",
    secondary: "#EA580C",
    accent: "#FB923C",
    background: "#FFF7ED",
    surface: "#FFFFFF",
    text: "#7C2D12",
  },

  midnight: {
    primary: "#6366F1",
    secondary: "#4F46E5",
    accent: "#818CF8",
    background: "#0F172A",
    surface: "#1E293B",
    text: "#F8FAFC",
  },

  amoled: {
    primary: "#3B82F6",
    secondary: "#8B5CF6",
    accent: "#06B6D4",
    background: "#000000",
    surface: "#050505",
    text: "#FFFFFF",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  "6xl": 64,
};

export const Radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  full: 9999,
};

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  "2xl": 24,
  "3xl": 30,
  "4xl": 36,
};

export const Shadow = {
  sm: {
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },

  md: {
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  lg: {
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: "system-ui",
    serif: "ui-serif",
    rounded: "ui-rounded",
    mono: "ui-monospace",
  },

  android: {
    sans: "sans-serif",
    serif: "serif",
    rounded: "sans-serif-medium",
    mono: "monospace",
  },

  web: {
    sans:
      "system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
    serif: "Georgia,'Times New Roman',serif",
    rounded: "'SF Pro Rounded',sans-serif",
    mono: "SFMono-Regular,Consolas,monospace",
  },

  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
});