"use client";

import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import MuiSelect from "@mui/material/Select";
import { useId, useState } from "react";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps {
  label?: string;
  name?: string;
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
 * Dropdown selector backed by MUI Select.
 */
export function Select({
  label,
  name,
  options,
  value,
  defaultValue = "",
  placeholder,
  onChange,
  error,
  helperText,
  disabled = false,
  fullWidth = true,
}: SelectProps) {
  const labelId = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  return (
    <FormControl
      size="small"
      fullWidth={fullWidth}
      error={Boolean(error)}
      disabled={disabled}
    >
      {label ? <InputLabel id={labelId}>{label}</InputLabel> : null}
      <MuiSelect
        labelId={label ? labelId : undefined}
        label={label}
        name={name}
        value={currentValue}
        displayEmpty={Boolean(placeholder)}
        onChange={(event) => {
          const next = String(event.target.value);
          if (value === undefined) {
            setInternalValue(next);
          }
          onChange?.(next);
        }}
      >
        {placeholder ? (
          <MenuItem value="" disabled>
            {placeholder}
          </MenuItem>
        ) : null}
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
