"use client";

import Box from "@mui/material/Box";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";

export type ProgressTone = "primary" | "success" | "warning" | "error";

export interface ProgressProps {
  value: number;
  label?: string;
  showValue?: boolean;
  tone?: ProgressTone;
}

/**
 * Determinate progress bar backed by MUI LinearProgress.
 */
export function Progress({
  value,
  label,
  showValue = true,
  tone = "primary",
}: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <Box sx={{ width: "100%" }}>
      {label || showValue ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 0.75,
          }}
        >
          {label ? (
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              {label}
            </Typography>
          ) : (
            <span />
          )}
          {showValue ? (
            <Typography variant="caption" color="text.secondary">
              {Math.round(clamped)}%
            </Typography>
          ) : null}
        </Box>
      ) : null}
      <LinearProgress
        variant="determinate"
        value={clamped}
        color={tone}
        sx={{ height: 8, borderRadius: 999 }}
      />
    </Box>
  );
}
