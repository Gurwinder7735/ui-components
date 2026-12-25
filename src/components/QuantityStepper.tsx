"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import RemoveRoundedIcon from "@mui/icons-material/RemoveRounded";
import Box from "@mui/material/Box";
import MuiIconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  disabled?: boolean;
  label?: string;
  onChange: (nextValue: number) => void;
}

/**
 * Tactile +/- quantity selector styled with active theme tokens.
 */
export function QuantityStepper({
  value,
  min = 1,
  max,
  size = "md",
  disabled = false,
  label,
  onChange,
}: QuantityStepperProps) {
  const canDecrement = !disabled && value > min;
  const canIncrement = !disabled && (max === undefined || value < max);
  const btnSize = size === "sm" ? 28 : 34;

  return (
    <Box
      role="group"
      aria-label={label ?? "Quantity selector"}
      sx={(theme) => ({
        display: "inline-flex",
        alignItems: "center",
        gap: size === "sm" ? 0.5 : 1,
        borderRadius: 999,
        px: 0.5,
        py: 0.25,
        border: 1,
        borderColor: "divider",
        bgcolor:
          theme.surfaceStyle === "neumorphic" && theme.neumorphic
            ? theme.neumorphic.surface
            : "background.paper",
        boxShadow:
          theme.surfaceStyle === "neumorphic" && theme.neumorphic
            ? theme.neumorphic.raisedSm
            : undefined,
      })}
    >
      <MuiIconButton
        aria-label="Decrease quantity"
        size="small"
        disabled={!canDecrement}
        onClick={(event) => {
          event.stopPropagation();
          if (canDecrement) onChange(Math.max(min, value - 1));
        }}
        sx={{ width: btnSize, height: btnSize, borderRadius: 999 }}
      >
        <RemoveRoundedIcon fontSize={size === "sm" ? "small" : "medium"} />
      </MuiIconButton>

      <Typography
        component="span"
        variant={size === "sm" ? "body2" : "body1"}
        sx={{
          minWidth: size === "sm" ? 22 : 28,
          textAlign: "center",
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
          userSelect: "none",
        }}
      >
        {value}
      </Typography>

      <MuiIconButton
        aria-label="Increase quantity"
        size="small"
        disabled={!canIncrement}
        onClick={(event) => {
          event.stopPropagation();
          if (canIncrement) {
            onChange(max !== undefined ? Math.min(max, value + 1) : value + 1);
          }
        }}
        sx={{ width: btnSize, height: btnSize, borderRadius: 999 }}
      >
        <AddRoundedIcon fontSize={size === "sm" ? "small" : "medium"} />
      </MuiIconButton>
    </Box>
  );
}
