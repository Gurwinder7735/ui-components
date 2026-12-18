"use client";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs, { type Dayjs } from "dayjs";
import { useMemo, useState } from "react";

export interface DatePickerProps {
  label?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  minDate?: string;
  maxDate?: string;
  disableFuture?: boolean;
  disablePast?: boolean;
  disabledDates?: string[];
  clearable?: boolean;
  format?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

function toDayjs(iso?: string): Dayjs | null {
  if (!iso) return null;
  const parsed = dayjs(iso, "YYYY-MM-DD", true);
  if (parsed.isValid()) return parsed;
  const loose = dayjs(iso);
  return loose.isValid() ? loose : null;
}

/**
 * MUI X DatePicker wrapper emitting ISO YYYY-MM-DD strings with minimal-prop ergonomics.
 */
export function DatePicker({
  label,
  name,
  value,
  defaultValue = "",
  onChange,
  minDate,
  maxDate,
  disableFuture = false,
  disablePast = false,
  disabledDates = [],
  clearable = true,
  format = "MMM D, YYYY",
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
}: DatePickerProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const disabledSet = useMemo(() => new Set(disabledDates), [disabledDates]);

  const parsedValue = useMemo(() => toDayjs(currentValue), [currentValue]);
  const parsedMinDate = useMemo(
    () => (minDate ? toDayjs(minDate) ?? undefined : undefined),
    [minDate],
  );
  const parsedMaxDate = useMemo(
    () => (maxDate ? toDayjs(maxDate) ?? undefined : undefined),
    [maxDate],
  );

  const handleChange = (next: Dayjs | null) => {
    const iso = next && next.isValid() ? next.format("YYYY-MM-DD") : "";
    if (!isControlled) {
      setInternalValue(iso);
    }
    onChange?.(iso);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <MuiDatePicker
        label={label}
        name={name}
        value={parsedValue}
        onChange={handleChange}
        minDate={parsedMinDate}
        maxDate={parsedMaxDate}
        disableFuture={disableFuture}
        disablePast={disablePast}
        shouldDisableDate={
          disabledSet.size > 0
            ? (day) => disabledSet.has(day.format("YYYY-MM-DD"))
            : undefined
        }
        format={format}
        disabled={disabled}
        slotProps={{
          field: {
            clearable,
          },
          actionBar: {
            actions: clearable ? ["today", "clear"] : ["today"],
          },
          textField: {
            size: "small",
            fullWidth,
            required,
            error: Boolean(error),
            helperText: error ?? helperText,
          },
        }}
      />
    </LocalizationProvider>
  );
}
