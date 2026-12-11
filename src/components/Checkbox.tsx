"use client";

import MuiCheckbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";

export interface CheckboxProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

/**
 * Labeled boolean checkbox backed by MUI Checkbox.
 */
export function Checkbox({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
}: CheckboxProps) {
  return (
    <FormControlLabel
      label={label}
      disabled={disabled}
      control={
        <MuiCheckbox
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={(_event, next) => onChange?.(next)}
        />
      }
    />
  );
}
