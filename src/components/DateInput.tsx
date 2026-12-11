"use client";

import TextField from "@mui/material/TextField";

export interface DateInputProps {
  label?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  min?: string;
  max?: string;
  onChange?: (value: string) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Native date picker input using ISO YYYY-MM-DD strings.
 */
export function DateInput({
  label,
  name,
  value,
  defaultValue,
  min,
  max,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
}: DateInputProps) {
  return (
    <TextField
      label={label}
      name={name}
      type="date"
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
        htmlInput: { min, max },
      }}
    />
  );
}
