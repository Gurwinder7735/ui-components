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
    /** AA-compliant text on `successBg` (>= 4.5:1 for small text). */
    successText: "#166534",
    warning: "#D97706",
    warningBg: "#FEF3C7",
    /** AA-compliant text on `warningBg` (>= 4.5:1 for small text). */
    warningText: "#78350F",
    error: "#DC2626",
    errorBg: "#FEE2E2",
    /** AA-compliant text on `errorBg` (>= 4.5:1 for small text). */
    errorText: "#991B1B",
    info: "#0284C7",
    infoBg: "#E0F2FE",
    /** AA-compliant text on `infoBg` (>= 4.5:1 for small text). */
    infoText: "#0C4A6E",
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
