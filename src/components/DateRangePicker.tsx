"use client";

import DateRangeRounded from "@mui/icons-material/DateRangeRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Popover from "@mui/material/Popover";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useMemo, useState } from "react";
import { CalendarGrid } from "./CalendarGrid";
import {
  addDays,
  addMonths,
  formatDisplayDate,
  isValidDateKey,
  parseLocalDate,
  toDateKey,
} from "./dateUtils";

export interface DateRangeValue {
  start: string;
  end: string;
}

export interface DateRangePreset {
  label: string;
  range: DateRangeValue;
}

export interface DateRangePickerProps {
  label?: string;
  name?: string;
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onChange?: (range: DateRangeValue) => void;
  presets?: DateRangePreset[] | boolean;
  placeholder?: string;
  minDate?: string;
  maxDate?: string;
  disableFuture?: boolean;
  weekStartsOn?: 0 | 1;
  clearable?: boolean;
  calendars?: 1 | 2;
  locale?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

const EMPTY_RANGE: DateRangeValue = { start: "", end: "" };

function buildDefaultPresets(today: Date): DateRangePreset[] {
  const todayKey = toDateKey(today);
  const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
  const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);

  return [
    { label: "Today", range: { start: todayKey, end: todayKey } },
    {
      label: "Last 7 days",
      range: { start: toDateKey(addDays(today, -6)), end: todayKey },
    },
    {
      label: "Last 30 days",
      range: { start: toDateKey(addDays(today, -29)), end: todayKey },
    },
    {
      label: "This month",
      range: { start: toDateKey(thisMonthStart), end: todayKey },
    },
    {
      label: "Last month",
      range: {
        start: toDateKey(lastMonthStart),
        end: toDateKey(lastMonthEnd),
      },
    },
  ];
}

/**
 * Dual-calendar MUI popover date-range picker with quick presets and hover preview.
 */
export function DateRangePicker({
  label,
  name,
  value,
  defaultValue = EMPTY_RANGE,
  onChange,
  presets = true,
  placeholder = "Select date range",
  minDate,
  maxDate,
  disableFuture = false,
  weekStartsOn = 1,
  clearable = true,
  calendars = 2,
  locale,
  error,
  helperText,
  required = false,
  disabled = false,
  fullWidth = true,
}: DateRangePickerProps) {
  const [internalValue, setInternalValue] = useState<DateRangeValue>(defaultValue);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const today = useMemo(() => new Date(), []);
  const todayKey = toDateKey(today);

  const effectiveMaxDate = useMemo(() => {
    if (!disableFuture) return maxDate;
    if (!maxDate) return todayKey;
    return maxDate < todayKey ? maxDate : todayKey;
  }, [maxDate, disableFuture, todayKey]);

  const resolvedPresets = useMemo(() => {
    if (presets === false) return [];
    if (Array.isArray(presets)) return presets;
    return buildDefaultPresets(today);
  }, [presets, today]);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [draftStart, setDraftStart] = useState<string>("");
  const [hoverDate, setHoverDate] = useState<string | null>(null);
  const [leftMonth, setLeftMonth] = useState<{ year: number; month: number }>(
    () => {
      const seed = isValidDateKey(currentValue.start)
        ? parseLocalDate(currentValue.start)
        : today;
      return { year: seed.getFullYear(), month: seed.getMonth() };
    },
  );

  const rightMonth = useMemo(
    () => addMonths(leftMonth.year, leftMonth.month, 1),
    [leftMonth],
  );

  const commitRange = (next: DateRangeValue) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const handleOpen = (e: React.MouseEvent<HTMLElement>) => {
    if (disabled) return;
    const seed = isValidDateKey(currentValue.start)
      ? parseLocalDate(currentValue.start)
      : today;
    setLeftMonth({ year: seed.getFullYear(), month: seed.getMonth() });
    setDraftStart("");
    setHoverDate(null);
    setAnchorEl(e.currentTarget);
  };

  const handleDateClick = (key: string) => {
    if (!draftStart) {
      setDraftStart(key);
      return;
    }
    const ordered: DateRangeValue =
      key < draftStart
        ? { start: key, end: draftStart }
        : { start: draftStart, end: key };
    setDraftStart("");
    setHoverDate(null);
    commitRange(ordered);
    setAnchorEl(null);
  };

  const hasValue =
    isValidDateKey(currentValue.start) && isValidDateKey(currentValue.end);
  const displayText = hasValue
    ? `${formatDisplayDate(currentValue.start, locale)} – ${formatDisplayDate(currentValue.end, locale)}`
    : "";

  return (
    <>
      <TextField
        label={label}
        name={name}
        value={displayText}
        placeholder={placeholder}
        error={Boolean(error)}
        helperText={error ?? helperText}
        required={required}
        disabled={disabled}
        fullWidth={fullWidth}
        size="small"
        onClick={handleOpen}
        slotProps={{
          htmlInput: {
            readOnly: true,
            style: { cursor: disabled ? "default" : "pointer" },
          },
          input: {
            endAdornment: (
              <InputAdornment position="end">
                {clearable && hasValue && !disabled ? (
                  <IconButton
                    size="small"
                    aria-label="Clear date range"
                    onClick={(e) => {
                      e.stopPropagation();
                      commitRange(EMPTY_RANGE);
                    }}
                    edge="end"
                    sx={{ mr: 0.25 }}
                  >
                    <CloseRounded fontSize="small" />
                  </IconButton>
                ) : null}
                <IconButton
                  size="small"
                  aria-label="Open date range calendar"
                  disabled={disabled}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpen(e);
                  }}
                  edge="end"
                >
                  <DateRangeRounded sx={{ fontSize: 18 }} />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => {
          setDraftStart("");
          setHoverDate(null);
          setAnchorEl(null);
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        slotProps={{
          paper: {
            sx: { p: 2, borderRadius: 2, mt: 0.5, maxWidth: "calc(100vw - 32px)" },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
          }}
        >
          {resolvedPresets.length > 0 ? (
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "row", md: "column" },
                flexWrap: "wrap",
                gap: 0.5,
                minWidth: { md: 140 },
                pr: { md: 1.5 },
                borderRight: { md: 1 },
                borderBottom: { xs: 1, md: 0 },
                pb: { xs: 1, md: 0 },
                borderColor: "divider",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 600,
                  px: 1,
                  py: 0.5,
                  display: { xs: "none", md: "block" },
                }}
              >
                Quick Ranges
              </Typography>
              {resolvedPresets.map((preset) => {
                const isActive =
                  currentValue.start === preset.range.start &&
                  currentValue.end === preset.range.end;
                return (
                  <Button
                    key={preset.label}
                    size="small"
                    variant={isActive ? "contained" : "text"}
                    color={isActive ? "primary" : "inherit"}
                    onClick={() => {
                      setDraftStart("");
                      commitRange(preset.range);
                      setAnchorEl(null);
                    }}
                    sx={{
                      justifyContent: "flex-start",
                      fontWeight: isActive ? 600 : 500,
                      px: 1.25,
                      borderRadius: 1.25,
                    }}
                  >
                    {preset.label}
                  </Button>
                );
              })}
            </Box>
          ) : null}

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2.5,
              }}
            >
              <CalendarGrid
                year={leftMonth.year}
                month={leftMonth.month}
                weekStartsOn={weekStartsOn}
                locale={locale}
                rangeStart={draftStart || currentValue.start || undefined}
                rangeEnd={draftStart ? undefined : currentValue.end || undefined}
                hoverDate={draftStart ? (hoverDate ?? undefined) : undefined}
                minDate={minDate}
                maxDate={effectiveMaxDate}
                showPrevArrow
                showNextArrow={calendars === 1}
                onPrevMonth={() =>
                  setLeftMonth((prev) => addMonths(prev.year, prev.month, -1))
                }
                onNextMonth={() =>
                  setLeftMonth((prev) => addMonths(prev.year, prev.month, 1))
                }
                onSelectDate={handleDateClick}
                onHoverDate={setHoverDate}
              />

              {calendars === 2 ? (
                <Box sx={{ display: { xs: "none", sm: "block" } }}>
                  <CalendarGrid
                    year={rightMonth.year}
                    month={rightMonth.month}
                    weekStartsOn={weekStartsOn}
                    locale={locale}
                    rangeStart={draftStart || currentValue.start || undefined}
                    rangeEnd={
                      draftStart ? undefined : currentValue.end || undefined
                    }
                    hoverDate={
                      draftStart ? (hoverDate ?? undefined) : undefined
                    }
                    minDate={minDate}
                    maxDate={effectiveMaxDate}
                    showPrevArrow={false}
                    showNextArrow
                    onNextMonth={() =>
                      setLeftMonth((prev) =>
                        addMonths(prev.year, prev.month, 1),
                      )
                    }
                    onSelectDate={handleDateClick}
                    onHoverDate={setHoverDate}
                  />
                </Box>
              ) : null}
            </Box>

            <Divider />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {draftStart
                  ? `Start: ${formatDisplayDate(draftStart, locale)} — pick end date`
                  : hasValue
                    ? `${formatDisplayDate(currentValue.start, locale)} – ${formatDisplayDate(currentValue.end, locale)}`
                    : "Click a start date, then an end date"}
              </Typography>
              {clearable && (hasValue || draftStart) ? (
                <Button
                  size="small"
                  variant="text"
                  color="inherit"
                  onClick={() => {
                    setDraftStart("");
                    commitRange(EMPTY_RANGE);
                    setAnchorEl(null);
                  }}
                >
                  Clear
                </Button>
              ) : null}
            </Box>
          </Box>
        </Box>
      </Popover>
    </>
  );
}
