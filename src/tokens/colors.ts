export const colorTokens = {
  brand: {
    primary: "#2563EB",
    primaryHover: "#1D4ED8",
    primaryContrast: "#FFFFFF",
    secondary: "#7C3AED",
    secondaryHover: "#6D28D9",
    secondaryContrast: "#FFFFFF",
  },
  semantic: {
    success: "#16A34A",
    successBg: "#DCFCE7",
    warning: "#D97706",
    warningBg: "#FEF3C7",
    error: "#DC2626",
    errorBg: "#FEE2E2",
    info: "#0284C7",
    infoBg: "#E0F2FE",
  },
  neutral: {
    0: "#FFFFFF",
    50: "#F8FAFC",
    100: "#F1F5F9",
    200: "#E2E8F0",
    300: "#CBD5E1",
    400: "#94A3B8",
    500: "#64748B",
    600: "#475569",
    700: "#334155",
    800: "#1E293B",
    900: "#0F172A",
    950: "#020617",
  },
} as const;

export type ColorTokens = typeof colorTokens;
