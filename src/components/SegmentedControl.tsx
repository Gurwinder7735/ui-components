"use client";

import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useState } from "react";

export interface SegmentedOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  size?: "sm" | "md";
  onChange?: (value: string) => void;
}

/**
 * Exclusive segmented toggle control backed by MUI ToggleButtonGroup.
 */
export function SegmentedControl({
  options,
  value,
  defaultValue,
  size = "md",
  onChange,
}: SegmentedControlProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? options[0]?.value ?? "",
  );
  const currentValue = value !== undefined ? value : internalValue;

  return (
    <ToggleButtonGroup
      exclusive
      value={currentValue}
      size={size === "sm" ? "small" : "medium"}
      color="primary"
      onChange={(_event, next: string | null) => {
        if (next === null) return;
        if (value === undefined) {
          setInternalValue(next);
        }
        onChange?.(next);
      }}
    >
      {options.map((option) => (
        <ToggleButton
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          sx={{ textTransform: "none", fontWeight: 500, px: 2 }}
        >
          {option.label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
