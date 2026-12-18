import {
  tokens,
  type TextVariant,
  type TextVariantSpec,
} from "../tokens";
import type { ThemeSurfaceStyle } from "./neumorphic";

export type ThemeRadiusPreset = "sharp" | "rounded" | "pill";

export interface ProjectThemeTypography {
  /** Base font family override (defaults to `tokens.typography.fontFamily.sans`). */
  fontFamily?: string;
  /**
   * Per-variant overrides merged onto the design-system text variants.
   * Read by `Heading` / `Text` through `theme.tokens.textVariants`.
   */
  textVariants?: Partial<Record<TextVariant, Partial<TextVariantSpec>>>;
}

export interface ProjectThemeConfig {
  name: string;
  colors: {
    primary: string;
    primaryDarkMode?: string;
    primaryHover?: string;
    primaryContrast?: string;
    secondary: string;
    secondaryDarkMode?: string;
    secondaryHover?: string;
    secondaryContrast?: string;
    backgroundLight?: string;
    surfaceLight?: string;
    backgroundDark?: string;
    surfaceDark?: string;
  };
  radius?: ThemeRadiusPreset;
  surfaceStyle?: ThemeSurfaceStyle;
  fontFamily?: string;
  typography?: ProjectThemeTypography;
}

export type ThemePresetName =
  | "ocean"
  | "emerald"
  | "sunset"
  | "violet"
  | "slate";

/**
 * Helper for defining a typed project theme configuration.
 */
export function defineProjectTheme(
  config: ProjectThemeConfig,
): ProjectThemeConfig {
  return config;
}

export const themePresets: Record<ThemePresetName, ProjectThemeConfig> = {
  ocean: {
    name: "ocean",
    colors: {
      primary: "#2563EB",
      primaryDarkMode: "#60A5FA",
      primaryHover: "#1D4ED8",
      primaryContrast: "#FFFFFF",
      secondary: "#0EA5E9",
      secondaryDarkMode: "#38BDF8",
      secondaryHover: "#0284C7",
      secondaryContrast: "#FFFFFF",
      backgroundLight: tokens.colors.neutral[50],
      surfaceLight: tokens.colors.neutral[0],
      backgroundDark: tokens.colors.neutral[950],
      surfaceDark: tokens.colors.neutral[900],
    },
    radius: "rounded",
  },
  emerald: {
    name: "emerald",
    colors: {
      primary: "#059669",
      primaryDarkMode: "#34D399",
      primaryHover: "#047857",
      primaryContrast: "#FFFFFF",
      secondary: "#0D9488",
      secondaryDarkMode: "#2DD4BF",
      secondaryHover: "#0F766E",
      secondaryContrast: "#FFFFFF",
      backgroundLight: "#F6FBF9",
      surfaceLight: "#FFFFFF",
      backgroundDark: "#04120E",
      surfaceDark: "#091E18",
    },
    radius: "rounded",
  },
  sunset: {
    name: "sunset",
    colors: {
      primary: "#EA580C",
      primaryDarkMode: "#FB923C",
      primaryHover: "#C2410C",
      primaryContrast: "#FFFFFF",
      secondary: "#E11D48",
      secondaryDarkMode: "#FB7185",
      secondaryHover: "#BE123C",
      secondaryContrast: "#FFFFFF",
      backgroundLight: "#FFFBF7",
      surfaceLight: "#FFFFFF",
      backgroundDark: "#140B07",
      surfaceDark: "#1F120C",
    },
    radius: "pill",
  },
  violet: {
    name: "violet",
    colors: {
      primary: "#7C3AED",
      primaryDarkMode: "#A78BFA",
      primaryHover: "#6D28D9",
      primaryContrast: "#FFFFFF",
      secondary: "#DB2777",
      secondaryDarkMode: "#F472B6",
      secondaryHover: "#BE185D",
      secondaryContrast: "#FFFFFF",
      backgroundLight: "#FAF8FF",
      surfaceLight: "#FFFFFF",
      backgroundDark: "#0E0919",
      surfaceDark: "#181129",
    },
    radius: "rounded",
  },
  slate: {
    name: "slate",
    colors: {
      primary: "#0F172A",
      primaryDarkMode: "#E2E8F0",
      primaryHover: "#1E293B",
      primaryContrast: "#FFFFFF",
      secondary: "#475569",
      secondaryDarkMode: "#94A3B8",
      secondaryHover: "#334155",
      secondaryContrast: "#FFFFFF",
      backgroundLight: "#F8FAFC",
      surfaceLight: "#FFFFFF",
      backgroundDark: "#020617",
      surfaceDark: "#0F172A",
    },
    radius: "sharp",
  },
};
