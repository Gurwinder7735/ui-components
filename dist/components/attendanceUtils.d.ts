import { type Theme } from "@mui/material/styles";
export { addDays, formatWeekRangeLabel, getMonthCalendarGrid, getStartOfWeek, getWeekDays, parseLocalDate, toDateKey, } from "./dateUtils";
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
export declare function normalizeAttendanceRecord(entry?: AttendanceRecord | AttendanceStatus): AttendanceRecord;
//# sourceMappingURL=attendanceUtils.d.ts.map