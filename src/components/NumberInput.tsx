"use client";

import TextField from "@mui/material/TextField";

export interface NumberInputProps {
  label?: string;
  name?: string;
  placeholder?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number | undefined) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Numeric input that converts values cleanly to number | undefined.
 */
export function NumberInput({
  label,
  name,
  placeholder,
  value,
  defaultValue,
  min,
  max,
  step = 1,
  onChange,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
}: NumberInputProps) {
  return (
    <TextField
      label={label}
      name={name}
      type="number"
      placeholder={placeholder}
      value={value ?? ""}
      defaultValue={value === undefined ? defaultValue : undefined}
      onChange={(event) => {
        const raw = event.target.value;
        if (raw === "") {
          onChange?.(undefined);
          return;
        }
        const parsed = Number(raw);
        if (!Number.isNaN(parsed)) {
          onChange?.(parsed);
        }
      }}
      error={Boolean(error)}
      helperText={error ?? helperText}
      required={required}
      disabled={disabled}
      fullWidth={fullWidth}
      size="small"
      slotProps={{
        htmlInput: { min, max, step },
      }}
    />
  );
}
