import { createTheme, type Theme } from "@mui/material/styles";
import {
  tokens,
  type DesignTokens,
  type TextVariant,
} from "../tokens";
import {
  themePresets,
  type ProjectThemeConfig,
  type ThemePresetName,
  type ThemeRadiusPreset,
} from "./presets";

export type ThemeMode = "light" | "dark";

export interface CreateAppThemeOptions {
  mode?: ThemeMode;
  themeName?: ThemePresetName;
  themeConfig?: ProjectThemeConfig;
}

declare module "@mui/material/styles" {
  interface Theme {
    tokens: DesignTokens;
    projectTheme: ProjectThemeConfig;
  }
  interface ThemeOptions {
    tokens?: DesignTokens;
    projectTheme?: ProjectThemeConfig;
  }
}

const radiusByPreset: Record<ThemeRadiusPreset, { base: number; button: number }> = {
  sharp: { base: 4, button: 6 },
  rounded: { base: tokens.spacing.radii.md, button: tokens.spacing.radii.pill },
  pill: { base: tokens.spacing.radii.lg, button: tokens.spacing.radii.pill },
};

/**
 * Builds an MUI Theme backed by design tokens and a named or custom project theme config.
 */
export function createAppTheme(options: CreateAppThemeOptions = {}): Theme {
  const { mode = "light", themeName = "ocean", themeConfig } = options;
  const resolvedConfig = themeConfig ?? themePresets[themeName];
  const isDark = mode === "dark";
  const radii = radiusByPreset[resolvedConfig.radius ?? "rounded"];

  const resolvedTextVariants: DesignTokens["textVariants"] = {
    ...tokens.textVariants,
  };
  const variantOverrides = resolvedConfig.typography?.textVariants;
  if (variantOverrides) {
    for (const key of Object.keys(variantOverrides) as TextVariant[]) {
      const override = variantOverrides[key];
      if (override) {
        resolvedTextVariants[key] = {
          ...resolvedTextVariants[key],
          ...override,
        };
      }
    }
  }
  const resolvedTokens: DesignTokens = variantOverrides
    ? { ...tokens, textVariants: resolvedTextVariants }
    : tokens;
  const resolvedFontFamily =
    resolvedConfig.fontFamily ??
    resolvedConfig.typography?.fontFamily ??
    tokens.typography.fontFamily.sans;

  const primaryMain = isDark
    ? (resolvedConfig.colors.primaryDarkMode ??
      (themeName === "slate"
        ? tokens.colors.neutral[100]
        : resolvedConfig.colors.primary))
    : resolvedConfig.colors.primary;
  const primaryContrast = isDark
    ? resolvedConfig.colors.primaryDarkMode || themeName === "slate"
      ? tokens.colors.neutral[950]
      : (resolvedConfig.colors.primaryContrast ?? "#FFFFFF")
    : (resolvedConfig.colors.primaryContrast ?? "#FFFFFF");
  const secondaryMain = isDark
    ? (resolvedConfig.colors.secondaryDarkMode ?? resolvedConfig.colors.secondary)
    : resolvedConfig.colors.secondary;

  return createTheme({
    tokens: resolvedTokens,
    projectTheme: resolvedConfig,
    spacing: tokens.spacing.unit,
    shape: {
      borderRadius: radii.base,
    },
    palette: {
      mode,
      primary: {
        main: primaryMain,
        dark: isDark
          ? primaryMain
          : (resolvedConfig.colors.primaryHover ?? primaryMain),
        contrastText: primaryContrast,
      },
      secondary: {
        main: secondaryMain,
        dark: isDark
          ? secondaryMain
          : (resolvedConfig.colors.secondaryHover ?? secondaryMain),
        contrastText: isDark
          ? tokens.colors.neutral[950]
          : (resolvedConfig.colors.secondaryContrast ?? "#FFFFFF"),
      },
      success: {
        main: tokens.colors.semantic.success,
      },
      warning: {
        main: tokens.colors.semantic.warning,
      },
      error: {
        main: tokens.colors.semantic.error,
      },
      info: {
        main: tokens.colors.semantic.info,
      },
      background: {
        default: isDark
          ? (resolvedConfig.colors.backgroundDark ?? tokens.colors.neutral[950])
          : (resolvedConfig.colors.backgroundLight ?? tokens.colors.neutral[50]),
        paper: isDark
          ? (resolvedConfig.colors.surfaceDark ?? tokens.colors.neutral[900])
          : (resolvedConfig.colors.surfaceLight ?? tokens.colors.neutral[0]),
      },
      text: {
        primary: isDark ? tokens.colors.neutral[50] : tokens.colors.neutral[900],
        secondary: isDark ? tokens.colors.neutral[400] : tokens.colors.neutral[600],
      },
      divider: isDark ? tokens.colors.neutral[800] : tokens.colors.neutral[200],
    },
    typography: {
      fontFamily: resolvedFontFamily,
      h1: { fontWeight: tokens.typography.fontWeight.bold },
      h2: { fontWeight: tokens.typography.fontWeight.semibold },
      h3: { fontWeight: tokens.typography.fontWeight.semibold },
      h4: { fontWeight: tokens.typography.fontWeight.semibold },
      button: {
        fontWeight: tokens.typography.fontWeight.medium,
        textTransform: "none",
      },
    },
    components: {
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: radii.button,
            paddingInline: tokens.spacing.scale[5],
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: radii.base + 4,
            border: `1px solid ${
              isDark ? tokens.colors.neutral[800] : tokens.colors.neutral[200]
            }`,
            boxShadow: tokens.spacing.shadows.sm,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: radii.base,
          },
        },
      },
    },
  });
}

export const lightTheme = createAppTheme({ mode: "light" });
export const darkTheme = createAppTheme({ mode: "dark" });
