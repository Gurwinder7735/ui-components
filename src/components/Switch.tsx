"use client";

import FormControlLabel from "@mui/material/FormControlLabel";
import MuiSwitch from "@mui/material/Switch";

export interface SwitchProps {
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

/**
 * Labeled toggle switch backed by MUI Switch.
 */
export function Switch({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled = false,
}: SwitchProps) {
  return (
    <FormControlLabel
      label={label}
      disabled={disabled}
      control={
        <MuiSwitch
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={(_event, next) => onChange?.(next)}
        />
      }
    />
  );
}
