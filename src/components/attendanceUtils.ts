"use client";

import { alpha, type Theme } from "@mui/material/styles";
import { tokens } from "../tokens";
export {
  addDays,
  formatWeekRangeLabel,
  getMonthCalendarGrid,
  getStartOfWeek,
  getWeekDays,
  parseLocalDate,
  toDateKey,
} from "./dateUtils";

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
