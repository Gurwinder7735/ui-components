"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import MuiSelect from "@mui/material/Select";
import { useId, useState } from "react";
import type { SelectOption } from "./Select";

export interface MultiSelectProps {
  label?: string;
  name?: string;
  options: SelectOption[];
  value?: string[];
  defaultValue?: string[];
  placeholder?: string;
  onChange?: (values: string[]) => void;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Multi-value selector displaying chosen options as chips.
 */
export function MultiSelect({
  label,
  name,
  options,
  value,
  defaultValue = [],
  placeholder = "Select options",
  onChange,
  error,
  helperText,
  disabled = false,
  fullWidth = true,
}: MultiSelectProps) {
  const labelId = useId();
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const labelMap = new Map(options.map((item) => [item.value, item.label]));
  const hasPlaceholder = Boolean(placeholder);

  return (
    <FormControl
      size="small"
      fullWidth={fullWidth}
      error={Boolean(error)}
      disabled={disabled}
    >
      {label ? (
        <InputLabel id={labelId} shrink={hasPlaceholder ? true : undefined}>
          {label}
        </InputLabel>
      ) : null}
      <MuiSelect
        multiple
        labelId={label ? labelId : undefined}
        label={label}
        name={name}
        value={currentValue}
        displayEmpty={hasPlaceholder}
        notched={hasPlaceholder ? true : undefined}
        onChange={(event) => {
          const raw = event.target.value;
          const next = typeof raw === "string" ? raw.split(",") : raw;
          if (value === undefined) {
            setInternalValue(next);
          }
          onChange?.(next);
        }}
        renderValue={(selected) => {
          if (selected.length === 0) {
            return (
              <Box component="span" sx={{ color: "text.secondary" }}>
                {placeholder}
              </Box>
            );
          }
          return (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
              {selected.map((val) => (
                <Chip
                  key={val}
                  label={labelMap.get(val) ?? val}
                  size="small"
                />
              ))}
            </Box>
          );
        }}
      >
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </MuiSelect>
      {error || helperText ? (
        <FormHelperText>{error ?? helperText}</FormHelperText>
      ) : null}
    </FormControl>
  );
}
