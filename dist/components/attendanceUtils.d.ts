import { type Theme } from "@mui/material/styles";
export type AttendanceWeekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export interface AttendanceHoliday {
    date: string;
    label?: string;
    status?: AttendanceStatus;
}
export type AttendanceStatus = "present" | "absent" | "half-day" | "late" | "leave" | "remote" | "holiday" | "unmarked";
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
export declare const DEFAULT_ALLOWED_STATUSES: AttendanceStatus[];
export declare const ATTENDANCE_STATUS_META: Record<AttendanceStatus, AttendanceStatusMeta>;
/**
 * Resolves theme-aware background, text, and border colors for an attendance status cell.
 */
export declare function resolveAttendanceColors(status: AttendanceStatus, theme: Theme): {
    bgcolor: string;
    color: string;
    borderColor: string;
};
/**
 * Formats a local Date into a YYYY-MM-DD key without UTC timezone shift.
 */
export declare function toDateKey(date: Date): string;
/**
 * Parses a YYYY-MM-DD string or Date into a local midnight Date.
 */
export declare function parseLocalDate(input: Date | string): Date;
/**
 * Adds a whole number of local calendar days to a Date.
 */
export declare function addDays(date: Date, days: number): Date;
/**
 * Returns the start of the week containing `date`.
 */
export declare function getStartOfWeek(date: Date, weekStartsOn?: 0 | 1): Date;
/**
 * Builds the 7 consecutive local Date objects for the week starting at `weekStart`.
 */
export declare function getWeekDays(weekStart: Date): Date[];
/**
 * Generates a 6-week (42-cell) calendar grid for a given year and 0-indexed month.
 */
export declare function getMonthCalendarGrid(year: number, month: number, weekStartsOn?: 0 | 1): Date[];
/**
 * Formats a concise localized label for the 7-day range (e.g. "Dec 14 – Dec 20, 2026").
 */
export declare function formatWeekRangeLabel(weekStart: Date, locale?: string): string;
/**
 * Normalizes shorthand status strings or record objects into a full AttendanceRecord.
 */
export declare function normalizeAttendanceRecord(entry?: AttendanceRecord | AttendanceStatus): AttendanceRecord;
//# sourceMappingURL=attendanceUtils.d.ts.map