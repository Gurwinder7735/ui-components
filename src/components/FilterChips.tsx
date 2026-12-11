"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import { useState } from "react";

export interface FilterChipOption {
  label: string;
  value: string;
}

export interface FilterChipsProps {
  options: FilterChipOption[];
  value?: string[];
  defaultValue?: string[];
  multiple?: boolean;
  onChange?: (values: string[]) => void;
}

/**
 * Selectable filter pill group for categories, tags, and table filters.
 */
export function FilterChips({
  options,
  value,
  defaultValue = [],
  multiple = true,
  onChange,
}: FilterChipsProps) {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const selected = value !== undefined ? value : internalValue;

  function toggle(optionValue: string) {
    const isSelected = selected.includes(optionValue);
    let next: string[];

    if (multiple) {
      next = isSelected
        ? selected.filter((v) => v !== optionValue)
        : [...selected, optionValue];
    } else {
      next = isSelected ? [] : [optionValue];
    }

    if (value === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  }

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
      {options.map((option) => {
        const active = selected.includes(option.value);
        return (
          <Chip
            key={option.value}
            label={option.label}
            clickable
            color={active ? "primary" : "default"}
            variant={active ? "filled" : "outlined"}
            onClick={() => toggle(option.value)}
          />
        );
      })}
    </Box>
  );
}
