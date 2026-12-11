"use client";

import TextField from "@mui/material/TextField";

export interface TextareaProps {
  label?: string;
  name?: string;
  placeholder?: string;
  rows?: number;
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
 * Multi-line text input backed by MUI TextField.
 */
export function Textarea({
  label,
  name,
  placeholder,
  rows = 4,
  value,
  defaultValue,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
}: TextareaProps) {
  return (
    <TextField
      multiline
      rows={rows}
      label={label}
      name={name}
      placeholder={placeholder}
      value={value}
      defaultValue={defaultValue}
      onChange={(event) => onChange?.(event.target.value)}
      error={Boolean(error)}
      helperText={error ?? helperText}
      required={required}
      disabled={disabled}
      fullWidth={fullWidth}
      size="small"
    />
  );
}
