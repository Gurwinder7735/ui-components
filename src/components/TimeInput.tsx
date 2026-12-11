"use client";

import TextField from "@mui/material/TextField";

export interface TimeInputProps {
  label?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Native time picker input using HH:MM strings.
 */
export function TimeInput({
  label,
  name,
  value,
  defaultValue,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
}: TimeInputProps) {
  return (
    <TextField
      label={label}
      name={name}
      type="time"
      value={value}
      defaultValue={defaultValue}
      onChange={(event) => onChange?.(event.target.value)}
      error={Boolean(error)}
      helperText={error ?? helperText}
      required={required}
      disabled={disabled}
      fullWidth={fullWidth}
      size="small"
      slotProps={{
        inputLabel: { shrink: true },
      }}
    />
  );
}
