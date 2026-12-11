"use client";

import Box from "@mui/material/Box";
import type { ReactNode } from "react";

export type SectionSurface = "default" | "subtle" | "paper";
export type SectionSpacing = "sm" | "md" | "lg";

export interface SectionProps {
  id?: string;
  children: ReactNode;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
}

const spacingMap: Record<SectionSpacing, number> = {
  sm: 4,
  md: 7,
  lg: 10,
};

const surfaceMap: Record<SectionSurface, string> = {
  default: "background.default",
  subtle: "action.hover",
  paper: "background.paper",
};

/**
 * Full-width page section with consistent vertical rhythm and surface tone.
 */
export function Section({
  id,
  children,
  surface = "default",
  spacing = "md",
}: SectionProps) {
  return (
    <Box
      id={id}
      component="section"
      sx={{
        width: "100%",
        py: spacingMap[spacing],
        bgcolor: surfaceMap[surface],
      }}
    >
      {children}
    </Box>
  );
}
