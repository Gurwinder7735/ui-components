"use client";

import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

export type SpinnerSize = "sm" | "md" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  label?: string;
}

const sizeMap: Record<SpinnerSize, number> = {
  sm: 18,
  md: 28,
  lg: 40,
};

/**
 * Circular loading indicator with optional accessible label.
 */
export function Spinner({ size = "md", label }: SpinnerProps) {
  return (
    <Box
      role="status"
      sx={{ display: "inline-flex", alignItems: "center", gap: 1.5 }}
    >
      <CircularProgress size={sizeMap[size]} color="primary" />
      {label ? (
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
      ) : null}
    </Box>
  );
}
