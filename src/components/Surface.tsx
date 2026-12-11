"use client";

import Paper from "@mui/material/Paper";
import type { ReactNode } from "react";
import { tokens } from "../tokens";

export type SurfaceVariant = "flat" | "outlined" | "elevated";
export type SurfacePadding = "none" | "sm" | "md" | "lg";
export type SurfaceRadius = "sm" | "md" | "lg";

export interface SurfaceProps {
  children: ReactNode;
  variant?: SurfaceVariant;
  padding?: SurfacePadding;
  radius?: SurfaceRadius;
}

const paddingMap: Record<SurfacePadding, number> = {
  none: 0,
  sm: 2,
  md: 3,
  lg: 4,
};

/**
 * Generic themed surface container for panels, callouts, and grouped content.
 */
export function Surface({
  children,
  variant = "outlined",
  padding = "md",
  radius = "md",
}: SurfaceProps) {
  return (
    <Paper
      variant={variant === "outlined" ? "outlined" : "elevation"}
      elevation={variant === "elevated" ? 2 : 0}
      sx={(theme) => {
        const radii = theme.tokens?.spacing.radii ?? tokens.spacing.radii;
        const shadows = theme.tokens?.spacing.shadows ?? tokens.spacing.shadows;
        return {
          p: paddingMap[padding],
          borderRadius: `${radii[radius]}px`,
          boxShadow: variant === "elevated" ? shadows.md : "none",
        };
      }}
    >
      {children}
    </Paper>
  );
}
