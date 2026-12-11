"use client";

import Box from "@mui/material/Box";
import MuiSlider from "@mui/material/Slider";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export interface SliderProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
  onChange?: (value: number) => void;
  disabled?: boolean;
}

/**
 * Range slider with optional label and live numeric readout.
 */
export function Slider({
  label,
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  showValue = true,
  onChange,
  disabled = false,
}: SliderProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  return (
    <Box sx={{ width: "100%" }}>
      {label || showValue ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 0.5,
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
              {currentValue}
            </Typography>
          ) : null}
        </Box>
      ) : null}
      <MuiSlider
        value={currentValue}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        valueLabelDisplay="auto"
        onChange={(_event, next) => {
          const numeric = Array.isArray(next) ? next[0] : next;
          if (value === undefined) {
            setInternalValue(numeric);
          }
          onChange?.(numeric);
        }}
      />
    </Box>
  );
}
