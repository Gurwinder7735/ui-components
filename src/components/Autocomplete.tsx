"use client";

import MuiAutocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import type { SelectOption } from "./Select";

export interface AutocompleteProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Searchable single-select dropdown backed by MUI Autocomplete.
 */
export function Autocomplete({
  label,
  options,
  value,
  defaultValue = "",
  placeholder = "Type to search...",
  onChange,
  error,
  helperText,
  disabled = false,
  fullWidth = true,
}: AutocompleteProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;
  const selectedOption =
    options.find((option) => option.value === currentValue) ?? null;

  return (
    <MuiAutocomplete
      options={options}
      value={selectedOption}
      disabled={disabled}
      fullWidth={fullWidth}
      size="small"
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, target) => option.value === target.value}
      onChange={(_event, nextOption) => {
        const next = nextOption?.value ?? "";
        if (value === undefined) {
          setInternalValue(next);
        }
        onChange?.(next);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          error={Boolean(error)}
          helperText={error ?? helperText}
        />
      )}
    />
  );
}
