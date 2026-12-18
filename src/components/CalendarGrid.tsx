"use client";

import ChevronLeftRounded from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { useMemo } from "react";
import {
  getMonthCalendarGrid,
  getStartOfWeek,
  getWeekDays,
  toDateKey,
} from "./dateUtils";

export interface CalendarGridProps {
  year: number;
  month: number;
  weekStartsOn?: 0 | 1;
  locale?: string;
  selectedDate?: string;
  rangeStart?: string;
  rangeEnd?: string;
  hoverDate?: string;
  minDate?: string;
  maxDate?: string;
  disabledDates?: Set<string>;
  showPrevArrow?: boolean;
  showNextArrow?: boolean;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
  onSelectDate: (dateKey: string) => void;
  onHoverDate?: (dateKey: string | null) => void;
}

/**
 * Reusable MUI month calendar grid supporting single-date and range selection.
 */
export function CalendarGrid({
  year,
  month,
  weekStartsOn = 1,
  locale,
  selectedDate,
  rangeStart,
  rangeEnd,
  hoverDate,
  minDate,
  maxDate,
  disabledDates,
  showPrevArrow = true,
  showNextArrow = true,
  onPrevMonth,
  onNextMonth,
  onSelectDate,
  onHoverDate,
}: CalendarGridProps) {
  const theme = useTheme();
  const todayKey = toDateKey(new Date());

  const gridDays = useMemo(
    () => getMonthCalendarGrid(year, month, weekStartsOn),
    [year, month, weekStartsOn],
  );

  const weekdayHeaders = useMemo(() => {
    const start = getStartOfWeek(new Date(year, month, 1), weekStartsOn);
    return getWeekDays(start).map((d) =>
      new Intl.DateTimeFormat(locale, { weekday: "short" })
        .format(d)
        .slice(0, 2),
    );
  }, [year, month, weekStartsOn, locale]);

  const monthTitle = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }).format(new Date(year, month, 1)),
    [year, month, locale],
  );

  const effectiveStart = useMemo(() => {
    if (!rangeStart) return undefined;
    const endCandidate = rangeEnd || hoverDate;
    if (endCandidate && endCandidate < rangeStart) {
      return endCandidate;
    }
    return rangeStart;
  }, [rangeStart, rangeEnd, hoverDate]);

  const effectiveEnd = useMemo(() => {
    if (!rangeStart) return undefined;
    const endCandidate = rangeEnd || hoverDate;
    if (!endCandidate) return rangeStart;
    return endCandidate < rangeStart ? rangeStart : endCandidate;
  }, [rangeStart, rangeEnd, hoverDate]);

  const isDateDisabled = (key: string) => {
    if (minDate && key < minDate) return true;
    if (maxDate && key > maxDate) return true;
    if (disabledDates?.has(key)) return true;
    return false;
  };

  return (
    <Box sx={{ width: 268, userSelect: "none" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 1,
          px: 0.25,
        }}
      >
        {showPrevArrow ? (
          <IconButton
            size="small"
            aria-label="Previous month"
            onClick={onPrevMonth}
          >
            <ChevronLeftRounded fontSize="small" />
          </IconButton>
        ) : (
          <Box sx={{ width: 28 }} />
        )}

        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
          {monthTitle}
        </Typography>

        {showNextArrow ? (
          <IconButton
            size="small"
            aria-label="Next month"
            onClick={onNextMonth}
          >
            <ChevronRightRounded fontSize="small" />
          </IconButton>
        ) : (
          <Box sx={{ width: 28 }} />
        )}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 0.25,
          mb: 0.5,
        }}
      >
        {weekdayHeaders.map((lbl, idx) => (
          <Typography
            key={idx}
            variant="caption"
            color="text.secondary"
            align="center"
            sx={{ fontWeight: 600, py: 0.5 }}
          >
            {lbl}
          </Typography>
        ))}
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          rowGap: 0.25,
        }}
        onMouseLeave={() => onHoverDate?.(null)}
      >
        {gridDays.map((day) => {
          const key = toDateKey(day);
          const inMonth = day.getMonth() === month;
          const disabled = isDateDisabled(key);
          const isToday = key === todayKey;

          const isSingleSelected = selectedDate === key;
          const isRangeEdge =
            effectiveStart === key || effectiveEnd === key;
          const isSelected = isSingleSelected || isRangeEdge;
          const isInRange =
            Boolean(effectiveStart && effectiveEnd) &&
            key > (effectiveStart as string) &&
            key < (effectiveEnd as string);

          return (
            <Box
              key={key}
              sx={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
                bgcolor: isInRange
                  ? alpha(theme.palette.primary.main, 0.12)
                  : "transparent",
                borderTopLeftRadius:
                  effectiveStart === key ? 999 : 0,
                borderBottomLeftRadius:
                  effectiveStart === key ? 999 : 0,
                borderTopRightRadius:
                  effectiveEnd === key ? 999 : 0,
                borderBottomRightRadius:
                  effectiveEnd === key ? 999 : 0,
              }}
            >
              <Box
                component="button"
                type="button"
                disabled={disabled}
                aria-label={key}
                aria-pressed={isSelected}
                onClick={() => onSelectDate(key)}
                onMouseEnter={() => onHoverDate?.(key)}
                sx={{
                  width: 36,
                  height: 34,
                  borderRadius: 999,
                  border: isToday && !isSelected ? 1 : 0,
                  borderColor: "primary.main",
                  bgcolor: isSelected
                    ? theme.palette.primary.main
                    : "transparent",
                  color: disabled
                    ? "text.disabled"
                    : isSelected
                      ? theme.palette.primary.contrastText
                      : !inMonth
                        ? "text.disabled"
                        : "text.primary",
                  fontWeight: isSelected || isToday ? 700 : 400,
                  fontSize: "0.8rem",
                  fontVariantNumeric: "tabular-nums",
                  cursor: disabled ? "not-allowed" : "pointer",
                  fontFamily: "inherit",
                  transition: "background-color 120ms ease",
                  "&:hover": !disabled && !isSelected
                    ? {
                        bgcolor: alpha(theme.palette.primary.main, 0.14),
                      }
                    : undefined,
                }}
              >
                {day.getDate()}
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
