"use client";

import MuiDivider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

export type DividerSpacing = "sm" | "md" | "lg";

export interface DividerProps {
  label?: string;
  spacing?: DividerSpacing;
}

const spacingMap: Record<DividerSpacing, number> = {
  sm: 1.5,
  md: 3,
  lg: 5,
};

/**
 * Horizontal section separator with optional centered label.
 */
export function Divider({ label, spacing = "md" }: DividerProps) {
  return (
    <MuiDivider sx={{ my: spacingMap[spacing] }}>
      {label ? (
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
      ) : null}
    </MuiDivider>
  );
}
