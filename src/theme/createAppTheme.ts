import { alpha, createTheme, type Theme, type ThemeOptions } from "@mui/material/styles";
import {
  tokens,
  type DesignTokens,
  type TextVariant,
} from "../tokens";
import { getClayTokens, type ClayTokens } from "./clay";
import { getGlassTokens, type GlassTokens } from "./glass";
import { getLiquidGlassTokens, type LiquidGlassTokens } from "./liquidGlass";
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
    glass?: GlassTokens;
    liquidGlass?: LiquidGlassTokens;
    clay?: ClayTokens;
  }
  interface ThemeOptions {
    tokens?: DesignTokens;
    projectTheme?: ProjectThemeConfig;
    surfaceStyle?: ThemeSurfaceStyle;
    neumorphic?: NeumorphicTokens;
    glass?: GlassTokens;
    liquidGlass?: LiquidGlassTokens;
    clay?: ClayTokens;
  }
}

const radiusByPreset: Record<ThemeRadiusPreset, { base: number; button: number }> = {
  sharp: { base: 4, button: 6 },
  rounded: { base: tokens.spacing.radii.md, button: tokens.spacing.radii.pill },
  pill: { base: tokens.spacing.radii.lg, button: tokens.spacing.radii.pill },
};

function buildTranslucentComponents(
  translucent: GlassTokens | LiquidGlassTokens,
  isLiquid: boolean,
  radii: { base: number; button: number },
  primaryMain: string,
): ThemeOptions["components"] {
  const sheen = isLiquid ? (translucent as LiquidGlassTokens).sheen : "none";
  const sheenElevated = isLiquid
    ? (translucent as LiquidGlassTokens).sheenElevated
    : "none";
  const pillShadow = isLiquid
    ? (translucent as LiquidGlassTokens).pillShadow
    : translucent.shadowSm;
  const containerRadius = isLiquid ? 24 : Math.max(16, radii.base + 6);
  const pillRadius = isLiquid ? tokens.spacing.radii.pill : Math.max(14, radii.base + 2);
  const innerPillRadius = isLiquid ? tokens.spacing.radii.pill : Math.max(10, radii.base - 2);
  const inputRadius = isLiquid ? 16 : Math.max(12, radii.base);

  return {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: sheen,
          backgroundColor: translucent.surface,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          border: `1px solid ${translucent.border}`,
          boxShadow: translucent.shadowSm,
        },
      },
      variants: [
        {
          props: { variant: "outlined" },
          style: {
            border: `1px solid ${translucent.border}`,
            boxShadow: translucent.shadowSm,
          },
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: containerRadius,
          backgroundColor: translucent.surface,
          backgroundImage: sheen,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          border: `1px solid ${translucent.border}`,
          boxShadow: translucent.shadowMd,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: isLiquid ? tokens.spacing.radii.pill : radii.button,
          paddingInline: tokens.spacing.scale[5],
          transition: isLiquid
            ? "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease, background-color 180ms ease"
            : "box-shadow 150ms ease, transform 150ms ease, background-color 150ms ease",
          ...(isLiquid
            ? {
                "&:hover": { transform: "scale(1.015)" },
                "&:active": { transform: "scale(0.98)" },
              }
            : {}),
        },
        contained: {
          boxShadow: `0 4px 14px ${alpha(primaryMain, 0.28)}, inset 0 1px 0 rgba(255, 255, 255, 0.35)`,
        },
        outlined: {
          backgroundColor: translucent.surfaceSubtle,
          backgroundImage: sheen,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          border: `1px solid ${translucent.border}`,
          boxShadow: pillShadow,
          "&:hover": {
            backgroundColor: translucent.surfaceElevated,
            border: `1px solid ${translucent.border}`,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: inputRadius,
          backgroundColor: translucent.surfaceSubtle,
          backgroundImage: sheen,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: translucent.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: alpha(primaryMain, 0.45),
          },
          "&.Mui-focused": {
            backgroundColor: translucent.surfaceElevated,
            boxShadow: `0 0 0 2px ${alpha(primaryMain, 0.2)}`,
          },
        },
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          "& .MuiPickersOutlinedInput-root": {
            borderRadius: inputRadius,
            backgroundColor: translucent.surfaceSubtle,
            backdropFilter: translucent.blur,
            WebkitBackdropFilter: translucent.blur,
          },
          "& .MuiPickersOutlinedInput-notchedOutline": {
            borderColor: translucent.border,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          borderColor: translucent.border,
          ...(isLiquid ? { boxShadow: pillShadow } : {}),
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          backgroundColor: translucent.surfaceSubtle,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          padding: 4,
          gap: 4,
          borderRadius: pillRadius,
          border: `1px solid ${translucent.border}`,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          border: "none",
          borderRadius: `${innerPillRadius}px !important`,
          "&.Mui-selected": {
            backgroundColor: translucent.surfaceElevated,
            backgroundImage: sheenElevated,
            boxShadow: pillShadow,
            "&:hover": {
              backgroundColor: translucent.surfaceElevated,
            },
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          backgroundColor: translucent.surfaceSubtle,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          borderRadius: pillRadius,
          border: `1px solid ${translucent.border}`,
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
          borderRadius: innerPillRadius,
          textTransform: "none",
          fontWeight: 500,
          "&.Mui-selected": {
            backgroundColor: translucent.surfaceElevated,
            backgroundImage: sheenElevated,
            boxShadow: pillShadow,
            fontWeight: 600,
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: `${Math.max(16, radii.base + 4)}px !important`,
          backgroundColor: translucent.surface,
          backgroundImage: sheen,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
          border: `1px solid ${translucent.border}`,
          boxShadow: translucent.shadowSm,
          "&::before": {
            display: "none",
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: containerRadius,
          backgroundColor: translucent.surfaceElevated,
          backgroundImage: sheenElevated,
          backdropFilter: translucent.blurStrong,
          WebkitBackdropFilter: translucent.blurStrong,
          boxShadow: translucent.shadowLg,
          border: `1px solid ${translucent.border}`,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: isLiquid ? 20 : Math.max(14, radii.base + 4),
          backgroundColor: translucent.surfaceElevated,
          backgroundImage: sheenElevated,
          backdropFilter: translucent.blurStrong,
          WebkitBackdropFilter: translucent.blurStrong,
          boxShadow: translucent.shadowLg,
          border: `1px solid ${translucent.border}`,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: translucent.surface,
          backgroundImage: sheen,
          backdropFilter: translucent.blurStrong,
          WebkitBackdropFilter: translucent.blurStrong,
          boxShadow: translucent.shadowSm,
          borderBottom: `1px solid ${translucent.border}`,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        outlined: {
          backgroundColor: translucent.surface,
          backgroundImage: sheen,
          backdropFilter: translucent.blur,
          WebkitBackdropFilter: translucent.blur,
        },
      },
    },
  };
}

function buildClayComponents(
  clay: ClayTokens,
  primaryMain: string,
): ThemeOptions["components"] {
  return {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: clay.surface,
          border: `1px solid ${clay.border}`,
          boxShadow: clay.claySm,
        },
      },
      variants: [
        {
          props: { variant: "outlined" },
          style: {
            border: `1px solid ${clay.border}`,
            boxShadow: clay.claySm,
          },
        },
      ],
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 26,
          backgroundColor: clay.surface,
          border: `1px solid ${clay.border}`,
          boxShadow: clay.clayMd,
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
          borderRadius: tokens.spacing.radii.pill,
          paddingInline: tokens.spacing.scale[6],
          transition:
            "transform 160ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 160ms ease, background-color 160ms ease",
          "&:hover": {
            transform: "translateY(-1px)",
          },
          "&:active": {
            transform: "translateY(1px) scale(0.98)",
            boxShadow: clay.clayPressed,
          },
        },
        contained: {
          boxShadow: clay.clayPrimaryButton,
        },
        outlined: {
          backgroundColor: clay.surface,
          border: `1px solid ${clay.border}`,
          boxShadow: clay.claySm,
          "&:hover": {
            backgroundColor: clay.surface,
            border: `1px solid ${clay.border}`,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: clay.surfaceSoft,
          boxShadow: clay.clayInput,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: clay.border,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: alpha(primaryMain, 0.4),
          },
          "&.Mui-focused": {
            backgroundColor: clay.surface,
            boxShadow: `${clay.clayInput}, 0 0 0 2px ${alpha(primaryMain, 0.22)}`,
          },
        },
      },
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          "& .MuiPickersOutlinedInput-root": {
            borderRadius: 16,
            backgroundColor: clay.surfaceSoft,
            boxShadow: clay.clayInput,
          },
          "& .MuiPickersOutlinedInput-notchedOutline": {
            borderColor: clay.border,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: tokens.spacing.radii.pill,
          boxShadow: clay.claySm,
          borderColor: clay.border,
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        track: {
          backgroundColor: clay.surfaceSoft,
          opacity: 1,
          boxShadow: clay.clayInput,
        },
        thumb: {
          boxShadow: clay.claySm,
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        rail: {
          backgroundColor: clay.surfaceSoft,
          opacity: 1,
          boxShadow: clay.clayInput,
        },
        thumb: {
          boxShadow: clay.claySm,
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          backgroundColor: clay.surfaceSoft,
          boxShadow: clay.clayInput,
          padding: 4,
          gap: 4,
          borderRadius: tokens.spacing.radii.pill,
          border: `1px solid ${clay.border}`,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          border: "none",
          borderRadius: `${tokens.spacing.radii.pill}px !important`,
          "&.Mui-selected": {
            backgroundColor: clay.surface,
            boxShadow: clay.claySm,
            "&:hover": {
              backgroundColor: clay.surface,
            },
          },
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          backgroundColor: clay.surfaceSoft,
          boxShadow: clay.clayInput,
          borderRadius: tokens.spacing.radii.pill,
          border: `1px solid ${clay.border}`,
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
          borderRadius: tokens.spacing.radii.pill,
          textTransform: "none",
          fontWeight: 500,
          "&.Mui-selected": {
            backgroundColor: clay.surface,
            boxShadow: clay.claySm,
            fontWeight: 600,
          },
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: "22px !important",
          backgroundColor: clay.surface,
          border: `1px solid ${clay.border}`,
          boxShadow: clay.claySm,
          "&::before": {
            display: "none",
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 28,
          backgroundColor: clay.surface,
          boxShadow: clay.clayLg,
          border: `1px solid ${clay.border}`,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: 22,
          backgroundColor: clay.surface,
          boxShadow: clay.clayLg,
          border: `1px solid ${clay.border}`,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: clay.surface,
          boxShadow: clay.claySm,
          borderBottom: `1px solid ${clay.border}`,
          backgroundImage: "none",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        outlined: {
          backgroundColor: clay.surface,
          boxShadow: clay.claySm,
          borderRadius: 18,
        },
      },
    },
  };
}

function buildAutofillInputOverride(isDark: boolean): NonNullable<ThemeOptions["components"]>["MuiInputBase"] {
  const autofillTextColor = isDark
    ? tokens.colors.neutral[50]
    : tokens.colors.neutral[900];

  return {
    styleOverrides: {
      input: {
        "&:-webkit-autofill, &:-webkit-autofill:hover, &:-webkit-autofill:focus, &:-webkit-autofill:active": {
          WebkitBoxShadow: "0 0 0 1000px transparent inset",
          boxShadow: "0 0 0 1000px transparent inset",
          WebkitTextFillColor: autofillTextColor,
          caretColor: autofillTextColor,
          transition:
            "background-color 999999s ease-in-out 0s, color 999999s ease-in-out 0s",
        },
      },
    },
  };
}

function buildSurfaceComponents(
  surfaceStyle: ThemeSurfaceStyle,
  isDark: boolean,
  radii: { base: number; button: number },
  primaryMain: string,
  neu?: NeumorphicTokens,
  glass?: GlassTokens,
  liquidGlass?: LiquidGlassTokens,
  clay?: ClayTokens,
): ThemeOptions["components"] {
  if (surfaceStyle === "neumorphic" && neu) {
    return {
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
    };
  }

  if (surfaceStyle === "clay" && clay) {
    return buildClayComponents(clay, primaryMain);
  }

  if (surfaceStyle === "liquid-glass" && liquidGlass) {
    return buildTranslucentComponents(liquidGlass, true, radii, primaryMain);
  }

  if (surfaceStyle === "glass" && glass) {
    return buildTranslucentComponents(glass, false, radii, primaryMain);
  }

  return {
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
  };
}

/**
 * Builds an MUI Theme backed by design tokens, named or custom project theme config,
 * and optional surface styling ("default", "neumorphic", or "glass").
 */
export function createAppTheme(options: CreateAppThemeOptions = {}): Theme {
  const { mode = "light", themeName = "ocean", themeConfig } = options;
  const resolvedConfig = themeConfig ?? themePresets[themeName];
  const resolvedSurfaceStyle: ThemeSurfaceStyle =
    options.surfaceStyle ?? resolvedConfig.surfaceStyle ?? "default";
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

  const neu =
    resolvedSurfaceStyle === "neumorphic" ? getNeumorphicTokens(mode) : undefined;
  const glass =
    resolvedSurfaceStyle === "glass"
      ? getGlassTokens(mode, primaryMain, secondaryMain)
      : undefined;
  const liquidGlass =
    resolvedSurfaceStyle === "liquid-glass"
      ? getLiquidGlassTokens(mode, primaryMain, secondaryMain)
      : undefined;

  const clay =
    resolvedSurfaceStyle === "clay"
      ? getClayTokens(mode, primaryMain, secondaryMain)
      : undefined;

  const translucent = glass ?? liquidGlass;

  const bgDefault = neu
    ? neu.surface
    : clay
      ? clay.canvas
      : translucent
        ? translucent.canvas
        : isDark
          ? (resolvedConfig.colors.backgroundDark ?? tokens.colors.neutral[950])
          : (resolvedConfig.colors.backgroundLight ?? tokens.colors.neutral[50]);

  const bgPaper = neu
    ? neu.surface
    : clay
      ? clay.surface
      : translucent
        ? translucent.surface
        : isDark
          ? (resolvedConfig.colors.surfaceDark ?? tokens.colors.neutral[900])
          : (resolvedConfig.colors.surfaceLight ?? tokens.colors.neutral[0]);

  return createTheme({
    tokens: resolvedTokens,
    projectTheme: resolvedConfig,
    surfaceStyle: resolvedSurfaceStyle,
    neumorphic: neu,
    glass,
    liquidGlass,
    clay,
    spacing: tokens.spacing.unit,
    shape: {
      borderRadius:
        resolvedSurfaceStyle === "default"
          ? radii.base
          : resolvedSurfaceStyle === "liquid-glass" ||
              resolvedSurfaceStyle === "clay"
            ? 22
            : Math.max(12, radii.base),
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
        : translucent
          ? translucent.borderSubtle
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
    components: {
      MuiInputBase: buildAutofillInputOverride(isDark),
      ...buildSurfaceComponents(
        resolvedSurfaceStyle,
        isDark,
        radii,
        primaryMain,
        neu,
        glass,
        liquidGlass,
        clay,
      ),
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
export const glassLightTheme = createAppTheme({
  mode: "light",
  surfaceStyle: "glass",
});
export const glassDarkTheme = createAppTheme({
  mode: "dark",
  surfaceStyle: "glass",
});
export const liquidGlassLightTheme = createAppTheme({
  mode: "light",
  surfaceStyle: "liquid-glass",
});
export const liquidGlassDarkTheme = createAppTheme({
  mode: "dark",
  surfaceStyle: "liquid-glass",
});
export const clayLightTheme = createAppTheme({
  mode: "light",
  surfaceStyle: "clay",
});
export const clayDarkTheme = createAppTheme({
  mode: "dark",
  surfaceStyle: "clay",
});
