"use client";

import Box from "@mui/material/Box";
import MuiRating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import { useState } from "react";

export type RatingSize = "sm" | "md" | "lg";

export interface RatingProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  max?: number;
  readOnly?: boolean;
  size?: RatingSize;
  onChange?: (value: number) => void;
}

const sizeMap: Record<RatingSize, "small" | "medium" | "large"> = {
  sm: "small",
  md: "medium",
  lg: "large",
};

/**
 * Star rating display and input backed by MUI Rating.
 */
export function Rating({
  label,
  value,
  defaultValue = 0,
  max = 5,
  readOnly = false,
  size = "md",
  onChange,
}: RatingProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  return (
    <Box sx={{ display: "inline-flex", flexDirection: "column", gap: 0.5 }}>
      {label ? (
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {label}
        </Typography>
      ) : null}
      <MuiRating
        value={currentValue}
        max={max}
        readOnly={readOnly}
        size={sizeMap[size]}
        onChange={(_event, nextValue) => {
          const numeric = nextValue ?? 0;
          if (value === undefined) {
            setInternalValue(numeric);
          }
          onChange?.(numeric);
        }}
      />
    </Box>
  );
}
