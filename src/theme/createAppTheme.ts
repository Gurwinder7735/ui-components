import { alpha, createTheme, type Theme } from "@mui/material/styles";
import {
  tokens,
  type DesignTokens,
  type TextVariant,
} from "../tokens";
import {
  getNeumorphicTokens,
  type NeumorphicTokens,
  type ThemeSurfaceStyle,
} from "./neumorphic";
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
  surfaceStyle?: ThemeSurfaceStyle;
}

declare module "@mui/material/styles" {
  interface Theme {
    tokens: DesignTokens;
    projectTheme: ProjectThemeConfig;
    surfaceStyle: ThemeSurfaceStyle;
    neumorphic?: NeumorphicTokens;
  }
  interface ThemeOptions {
    tokens?: DesignTokens;
    projectTheme?: ProjectThemeConfig;
    surfaceStyle?: ThemeSurfaceStyle;
    neumorphic?: NeumorphicTokens;
  }
}

const radiusByPreset: Record<ThemeRadiusPreset, { base: number; button: number }> = {
  sharp: { base: 4, button: 6 },
  rounded: { base: tokens.spacing.radii.md, button: tokens.spacing.radii.pill },
  pill: { base: tokens.spacing.radii.lg, button: tokens.spacing.radii.pill },
};

/**
 * Builds an MUI Theme backed by design tokens, named or custom project theme config,
 * and optional Soft UI ("neumorphic") surface styling.
 */
export function createAppTheme(options: CreateAppThemeOptions = {}): Theme {
  const { mode = "light", themeName = "ocean", themeConfig } = options;
  const resolvedConfig = themeConfig ?? themePresets[themeName];
  const resolvedSurfaceStyle: ThemeSurfaceStyle =
    options.surfaceStyle ?? resolvedConfig.surfaceStyle ?? "default";
  const isNeumorphic = resolvedSurfaceStyle === "neumorphic";
  const neu = isNeumorphic ? getNeumorphicTokens(mode) : undefined;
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

  const bgDefault = neu
    ? neu.surface
    : isDark
      ? (resolvedConfig.colors.backgroundDark ?? tokens.colors.neutral[950])
      : (resolvedConfig.colors.backgroundLight ?? tokens.colors.neutral[50]);

  const bgPaper = neu
    ? neu.surface
    : isDark
      ? (resolvedConfig.colors.surfaceDark ?? tokens.colors.neutral[900])
      : (resolvedConfig.colors.surfaceLight ?? tokens.colors.neutral[0]);

  return createTheme({
    tokens: resolvedTokens,
    projectTheme: resolvedConfig,
    surfaceStyle: resolvedSurfaceStyle,
    neumorphic: neu,
    spacing: tokens.spacing.unit,
    shape: {
      borderRadius: isNeumorphic ? Math.max(12, radii.base) : radii.base,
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
        default: bgDefault,
        paper: bgPaper,
      },
      text: {
        primary: isDark ? tokens.colors.neutral[50] : tokens.colors.neutral[900],
        secondary: isDark ? tokens.colors.neutral[400] : tokens.colors.neutral[600],
      },
      divider: neu
        ? isDark
          ? "rgba(255, 255, 255, 0.08)"
          : "rgba(148, 163, 184, 0.28)"
        : isDark
          ? tokens.colors.neutral[800]
          : tokens.colors.neutral[200],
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
    components: neu
      ? {
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                backgroundColor: neu.surface,
                border: `1px solid ${neu.border}`,
                boxShadow: neu.raisedSm,
              },
            },
            variants: [
              {
                props: { variant: "outlined" },
                style: {
                  border: `1px solid ${neu.border}`,
                  boxShadow: neu.raisedSm,
                },
              },
            ],
          },
          MuiCard: {
            styleOverrides: {
              root: {
                borderRadius: Math.max(16, radii.base + 6),
                border: `1px solid ${neu.border}`,
                boxShadow: neu.raisedMd,
                backgroundImage: "none",
              },
            },
          },
          MuiButton: {
            defaultProps: {
              disableElevation: true,
            },
            styleOverrides: {
              root: {
                borderRadius: radii.button,
                paddingInline: tokens.spacing.scale[5],
                boxShadow: neu.raisedSm,
                transition:
                  "box-shadow 150ms ease, transform 150ms ease, background-color 150ms ease",
                "&:hover": {
                  boxShadow: neu.raisedMd,
                },
                "&:active": {
                  boxShadow: neu.insetSm,
                  transform: "scale(0.99)",
                },
              },
              outlined: {
                border: `1px solid ${neu.border}`,
                backgroundColor: neu.surface,
                "&:hover": {
                  border: `1px solid ${neu.border}`,
                  backgroundColor: neu.surface,
                },
              },
              text: {
                boxShadow: "none",
                "&:hover": {
                  boxShadow: neu.insetSm,
                  backgroundColor: "transparent",
                },
                "&:active": {
                  boxShadow: neu.inset,
                },
              },
            },
          },
          MuiIconButton: {
            styleOverrides: {
              root: {
                transition: "box-shadow 150ms ease, background-color 150ms ease",
                "&:hover": {
                  boxShadow: neu.raisedSm,
                  backgroundColor: "transparent",
                },
                "&:active": {
                  boxShadow: neu.insetSm,
                },
              },
            },
          },
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                borderRadius: Math.max(12, radii.base),
                backgroundColor: neu.surface,
                boxShadow: neu.inset,
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: neu.border,
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: neu.border,
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: alpha(primaryMain, 0.55),
                  borderWidth: 1,
                },
                "&.Mui-focused": {
                  boxShadow: `${neu.inset}, 0 0 0 2px ${alpha(primaryMain, 0.18)}`,
                },
              },
            },
          },
          MuiFormControl: {
            styleOverrides: {
              root: {
                "& .MuiPickersOutlinedInput-root": {
                  borderRadius: Math.max(12, radii.base),
                  backgroundColor: neu.surface,
                  boxShadow: neu.inset,
                },
                "& .MuiPickersOutlinedInput-notchedOutline": {
                  borderColor: neu.border,
                },
              },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                boxShadow: neu.raisedSm,
                borderColor: neu.border,
              },
            },
          },
          MuiSwitch: {
            styleOverrides: {
              track: {
                backgroundColor: neu.surface,
                opacity: 1,
                boxShadow: neu.insetSm,
                border: `1px solid ${neu.border}`,
              },
              thumb: {
                boxShadow: neu.raisedSm,
              },
            },
          },
          MuiSlider: {
            styleOverrides: {
              rail: {
                backgroundColor: neu.surface,
                opacity: 1,
                boxShadow: neu.insetSm,
              },
              thumb: {
                boxShadow: neu.raisedSm,
              },
            },
          },
          MuiLinearProgress: {
            styleOverrides: {
              root: {
                backgroundColor: neu.surface,
                boxShadow: neu.insetSm,
              },
            },
          },
          MuiToggleButtonGroup: {
            styleOverrides: {
              root: {
                backgroundColor: neu.surface,
                boxShadow: neu.insetSm,
                padding: 4,
                gap: 4,
                borderRadius: Math.max(14, radii.base + 2),
                border: `1px solid ${neu.border}`,
              },
            },
          },
          MuiToggleButton: {
            styleOverrides: {
              root: {
                border: "none",
                borderRadius: `${Math.max(10, radii.base - 2)}px !important`,
                "&.Mui-selected": {
                  backgroundColor: neu.surface,
                  boxShadow: neu.raisedSm,
                  "&:hover": {
                    backgroundColor: neu.surface,
                  },
                },
              },
            },
          },
          MuiTabs: {
            styleOverrides: {
              root: {
                backgroundColor: neu.surface,
                boxShadow: neu.insetSm,
                borderRadius: Math.max(14, radii.base + 2),
                padding: 4,
                minHeight: 42,
                borderBottom: "none",
              },
              indicator: {
                display: "none",
              },
            },
          },
          MuiTab: {
            styleOverrides: {
              root: {
                minHeight: 34,
                borderRadius: Math.max(10, radii.base - 2),
                textTransform: "none",
                fontWeight: 500,
                "&.Mui-selected": {
                  backgroundColor: neu.surface,
                  boxShadow: neu.raisedSm,
                  fontWeight: 600,
                },
              },
            },
          },
          MuiAccordion: {
            styleOverrides: {
              root: {
                borderRadius: `${Math.max(14, radii.base + 2)}px !important`,
                border: `1px solid ${neu.border}`,
                boxShadow: neu.raisedSm,
                "&::before": {
                  display: "none",
                },
              },
            },
          },
          MuiDialog: {
            styleOverrides: {
              paper: {
                borderRadius: Math.max(18, radii.base + 8),
                boxShadow: neu.raisedLg,
                border: `1px solid ${neu.border}`,
              },
            },
          },
          MuiPopover: {
            styleOverrides: {
              paper: {
                borderRadius: Math.max(14, radii.base + 4),
                boxShadow: neu.raisedLg,
                border: `1px solid ${neu.border}`,
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: {
                backgroundColor: neu.surface,
                boxShadow: neu.raisedSm,
                borderBottom: `1px solid ${neu.border}`,
                backgroundImage: "none",
              },
            },
          },
          MuiAlert: {
            styleOverrides: {
              outlined: {
                backgroundColor: neu.surface,
                boxShadow: neu.raisedSm,
              },
            },
          },
        }
      : {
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
export const neumorphicLightTheme = createAppTheme({
  mode: "light",
  surfaceStyle: "neumorphic",
});
export const neumorphicDarkTheme = createAppTheme({
  mode: "dark",
  surfaceStyle: "neumorphic",
});
