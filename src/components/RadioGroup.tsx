"use client";

import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import MuiRadioGroup from "@mui/material/RadioGroup";
import Typography from "@mui/material/Typography";

export interface RadioOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label?: string;
  name?: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  direction?: "row" | "column";
  onChange?: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

/**
 * Single-choice radio group backed by MUI RadioGroup.
 */
export function RadioGroup({
  label,
  name,
  options,
  value,
  defaultValue,
  direction = "column",
  onChange,
  error,
  disabled = false,
}: RadioGroupProps) {
  return (
    <FormControl error={Boolean(error)} disabled={disabled}>
      {label ? <FormLabel>{label}</FormLabel> : null}
      <MuiRadioGroup
        name={name}
        value={value}
        defaultValue={defaultValue}
        row={direction === "row"}
        onChange={(_event, next) => onChange?.(next)}
      >
        {options.map((option) => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            disabled={disabled || option.disabled}
            control={<Radio size="small" />}
            label={
              option.description ? (
                <div>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                    {option.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {option.description}
                  </Typography>
                </div>
              ) : (
                option.label
              )
            }
          />
        ))}
      </MuiRadioGroup>
      {error ? <FormHelperText>{error}</FormHelperText> : null}
    </FormControl>
  );
}
