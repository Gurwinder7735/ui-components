"use client";

import { alpha, type Theme } from "@mui/material/styles";
import { tokens } from "../tokens";

export type AttendanceWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface AttendanceHoliday {
  date: string;
  label?: string;
  status?: AttendanceStatus;
}

export type AttendanceStatus =
  | "present"
  | "absent"
  | "half-day"
  | "late"
  | "leave"
  | "remote"
  | "holiday"
  | "unmarked";

export interface AttendanceRecord {
  status: AttendanceStatus;
  hours?: number;
  checkIn?: string;
  checkOut?: string;
  note?: string;
  locked?: boolean;
}

export interface AttendanceEmployee {
  id: string;
  name: string;
  role?: string;
  department?: string;
  avatarSrc?: string;
  locked?: boolean;
  entries?: Record<string, AttendanceRecord | AttendanceStatus>;
}

export interface AttendanceStatusMeta {
  status: AttendanceStatus;
  shortLabel: string;
  defaultLabel: string;
  countAsPresentWeight: number;
}

export const DEFAULT_ALLOWED_STATUSES: AttendanceStatus[] = [
  "present",
  "half-day",
  "late",
  "remote",
  "leave",
  "absent",
  "holiday",
  "unmarked",
];

export const ATTENDANCE_STATUS_META: Record<
  AttendanceStatus,
  AttendanceStatusMeta
> = {
  present: {
    status: "present",
    shortLabel: "P",
    defaultLabel: "Present",
    countAsPresentWeight: 1,
  },
  "half-day": {
    status: "half-day",
    shortLabel: "½",
    defaultLabel: "Half Day",
    countAsPresentWeight: 0.5,
  },
  late: {
    status: "late",
    shortLabel: "L",
    defaultLabel: "Late",
    countAsPresentWeight: 1,
  },
  remote: {
    status: "remote",
    shortLabel: "WFH",
    defaultLabel: "Remote",
    countAsPresentWeight: 1,
  },
  leave: {
    status: "leave",
    shortLabel: "LV",
    defaultLabel: "On Leave",
    countAsPresentWeight: 0,
  },
  absent: {
    status: "absent",
    shortLabel: "A",
    defaultLabel: "Absent",
    countAsPresentWeight: 0,
  },
  holiday: {
    status: "holiday",
    shortLabel: "H",
    defaultLabel: "Holiday",
    countAsPresentWeight: 0,
  },
  unmarked: {
    status: "unmarked",
    shortLabel: "—",
    defaultLabel: "Unmarked",
    countAsPresentWeight: 0,
  },
};

/**
 * Resolves theme-aware background, text, and border colors for an attendance status cell.
 */
export function resolveAttendanceColors(
  status: AttendanceStatus,
  theme: Theme,
): { bgcolor: string; color: string; borderColor: string } {
  const isDark = theme.palette.mode === "dark";

  switch (status) {
    case "present":
      return {
        bgcolor: isDark
          ? alpha(theme.palette.success.main, 0.2)
          : tokens.colors.semantic.successBg,
        color: isDark
          ? theme.palette.success.light
          : tokens.colors.semantic.successText,
        borderColor: alpha(theme.palette.success.main, 0.35),
      };
    case "absent":
      return {
        bgcolor: isDark
          ? alpha(theme.palette.error.main, 0.2)
          : tokens.colors.semantic.errorBg,
        color: isDark
          ? theme.palette.error.light
          : tokens.colors.semantic.errorText,
        borderColor: alpha(theme.palette.error.main, 0.35),
      };
    case "half-day":
    case "late":
      return {
        bgcolor: isDark
          ? alpha(theme.palette.warning.main, 0.2)
          : tokens.colors.semantic.warningBg,
        color: isDark
          ? theme.palette.warning.light
          : tokens.colors.semantic.warningText,
        borderColor: alpha(theme.palette.warning.main, 0.38),
      };
    case "leave":
      return {
        bgcolor: isDark
          ? alpha(theme.palette.info.main, 0.2)
          : tokens.colors.semantic.infoBg,
        color: isDark
          ? theme.palette.info.light
          : tokens.colors.semantic.infoText,
        borderColor: alpha(theme.palette.info.main, 0.35),
      };
    case "remote":
      return {
        bgcolor: alpha(theme.palette.secondary.main, isDark ? 0.22 : 0.12),
        color: isDark
          ? theme.palette.secondary.light
          : theme.palette.secondary.dark,
        borderColor: alpha(theme.palette.secondary.main, 0.35),
      };
    case "holiday":
      return {
        bgcolor: isDark
          ? alpha(tokens.colors.neutral[400], 0.14)
          : tokens.colors.neutral[100],
        color: isDark ? tokens.colors.neutral[300] : tokens.colors.neutral[700],
        borderColor: theme.palette.divider,
      };
    case "unmarked":
    default:
      return {
        bgcolor: "transparent",
        color: theme.palette.text.disabled,
        borderColor: theme.palette.divider,
      };
  }
}

/**
 * Formats a local Date into a YYYY-MM-DD key without UTC timezone shift.
 */
export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Parses a YYYY-MM-DD string or Date into a local midnight Date.
 */
export function parseLocalDate(input: Date | string): Date {
  if (input instanceof Date) {
    return new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(input.trim());
  if (match) {
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }
  const parsed = new Date(input);
  if (Number.isNaN(parsed.getTime())) {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }
  return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

/**
 * Adds a whole number of local calendar days to a Date.
 */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/**
 * Returns the start of the week containing `date`.
 */
export function getStartOfWeek(date: Date, weekStartsOn: 0 | 1 = 1): Date {
  const local = parseLocalDate(date);
  const day = local.getDay();
  const diff = (day - weekStartsOn + 7) % 7;
  return addDays(local, -diff);
}

/**
 * Builds the 7 consecutive local Date objects for the week starting at `weekStart`.
 */
export function getWeekDays(weekStart: Date): Date[] {
  return Array.from({ length: 7 }, (_, idx) => addDays(weekStart, idx));
}

/**
 * Generates a 6-week (42-cell) calendar grid for a given year and 0-indexed month.
 */
export function getMonthCalendarGrid(
  year: number,
  month: number,
  weekStartsOn: 0 | 1 = 1,
): Date[] {
  const firstOfMonth = new Date(year, month, 1);
  const gridStart = getStartOfWeek(firstOfMonth, weekStartsOn);
  return Array.from({ length: 42 }, (_, idx) => addDays(gridStart, idx));
}

/**
 * Formats a concise localized label for the 7-day range (e.g. "Dec 14 – Dec 20, 2026").
 */
export function formatWeekRangeLabel(weekStart: Date, locale?: string): string {
  const weekEnd = addDays(weekStart, 6);
  const startFmt = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
  }).format(weekStart);

  const endFmt = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(weekEnd);

  return `${startFmt} – ${endFmt}`;
}

/**
 * Normalizes shorthand status strings or record objects into a full AttendanceRecord.
 */
export function normalizeAttendanceRecord(
  entry?: AttendanceRecord | AttendanceStatus,
): AttendanceRecord {
  if (!entry) {
    return { status: "unmarked" };
  }
  if (typeof entry === "string") {
    return { status: entry };
  }
  return entry;
}
