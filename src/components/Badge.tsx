"use client";

import Chip from "@mui/material/Chip";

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
 * Compact status pill backed by MUI Chip.
 */
export function Badge({
  label,
  tone = "neutral",
  variant = "solid",
  size = "sm",
}: BadgeProps) {
  return (
    <Chip
      label={label}
      color={toneToColor[tone]}
      size={size === "sm" ? "small" : "medium"}
      variant={variant === "outlined" ? "outlined" : "filled"}
      sx={
        variant === "soft"
          ? {
              opacity: 0.9,
              fontWeight: 600,
            }
          : { fontWeight: 600 }
      }
    />
  );
}
