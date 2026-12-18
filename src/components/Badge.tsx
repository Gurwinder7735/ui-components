"use client";

import Chip from "@mui/material/Chip";
import { alpha, type Theme } from "@mui/material/styles";
import { tokens } from "../tokens";

export type BadgeTone =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "info";
export type BadgeVariant = "soft" | "solid" | "outlined";
export type BadgeSize = "sm" | "md";

export interface BadgeProps {
  label: string;
  tone?: BadgeTone;
  variant?: BadgeVariant;
  size?: BadgeSize;
}

const toneToColor: Record<
  BadgeTone,
  "default" | "primary" | "success" | "warning" | "error" | "info"
> = {
  neutral: "default",
  primary: "primary",
  success: "success",
  warning: "warning",
  error: "error",
  info: "info",
};

/**
 * Soft tones pair a tinted background with a dedicated AA-compliant text color
 * (>= 4.5:1 for small text) instead of using the filled semantic color at
 * reduced opacity, which failed contrast on `success`/`warning`/`info`.
 */
function softToneSx(tone: BadgeTone, theme: Theme) {
  switch (tone) {
    case "primary":
      return {
        bgcolor: alpha(
          theme.palette.mode === "dark"
            ? theme.palette.primary.main
            : (theme.projectTheme?.colors.primary ?? theme.palette.primary.main),
          0.12,
        ),
        color:
          theme.palette.mode === "dark"
            ? theme.palette.primary.main
            : theme.palette.primary.dark,
      };
    case "success":
      return {
        bgcolor: tokens.colors.semantic.successBg,
        color: tokens.colors.semantic.successText,
      };
    case "warning":
      return {
        bgcolor: tokens.colors.semantic.warningBg,
        color: tokens.colors.semantic.warningText,
      };
    case "error":
      return {
        bgcolor: tokens.colors.semantic.errorBg,
        color: tokens.colors.semantic.errorText,
      };
    case "info":
      return {
        bgcolor: tokens.colors.semantic.infoBg,
        color: tokens.colors.semantic.infoText,
      };
    default:
      return {
        bgcolor: tokens.colors.neutral[100],
        color: tokens.colors.neutral[700],
      };
  }
}

/**
 * Compact status pill backed by MUI Chip.
 */
export function Badge({
  label,
  tone = "neutral",
  variant = "solid",
  size = "sm",
}: BadgeProps) {
  const isSoft = variant === "soft";

  return (
    <Chip
      label={label}
      color={isSoft ? "default" : toneToColor[tone]}
      size={size === "sm" ? "small" : "medium"}
      variant={variant === "outlined" ? "outlined" : "filled"}
      sx={
        isSoft
          ? (theme) => ({ fontWeight: 600, ...softToneSx(tone, theme) })
          : { fontWeight: 600 }
      }
    />
  );
}
