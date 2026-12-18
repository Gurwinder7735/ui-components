import { type ReactNode } from "react";
import { type AttendanceEmployee, type AttendanceHoliday, type AttendanceRecord, type AttendanceStatus, type AttendanceWeekday } from "./attendanceUtils";
export type AttendanceEditMode = "popover" | "cycle";
export interface AttendanceChangeInfo {
    employeeId: string;
    employee: AttendanceEmployee;
    date: string;
    record: AttendanceRecord;
    previousRecord: AttendanceRecord;
}
export interface AttendanceBulkDayChangeInfo {
    date: string;
    status: AttendanceStatus;
    employeeIds: string[];
}
export interface AttendanceEntryDisableContext {
    employee: AttendanceEmployee;
    date: string;
    record: AttendanceRecord;
    isFuture: boolean;
}
export interface AttendanceTrackerLabels {
    employeeColumn?: string;
    summaryColumn?: string;
    dailyTotalLabel?: string;
    today?: string;
    previousWeek?: string;
    nextWeek?: string;
    pickDate?: string;
    searchPlaceholder?: string;
    emptyTitle?: string;
    noSearchResults?: string;
    hoursLabel?: string;
    checkInLabel?: string;
    checkOutLabel?: string;
    noteLabel?: string;
    saveDetails?: string;
    markAllPrefix?: string;
    presentUnit?: string;
    lockedHint?: string;
    futureDateHint?: string;
}
export declare const defaultAttendanceTrackerLabels: Required<AttendanceTrackerLabels>;
export interface AttendanceTrackerProps {
    employees: AttendanceEmployee[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    weekStart?: Date | string;
    defaultWeekStart?: Date | string;
    onWeekChange?: (weekStart: Date) => void;
    weekStartsOn?: 0 | 1;
    weekendDays?: AttendanceWeekday[];
    weekendStatus?: AttendanceStatus;
    holidays?: Array<string | AttendanceHoliday>;
    locale?: string;
    editable?: boolean;
    editMode?: AttendanceEditMode;
    disableFuture?: boolean;
    minDate?: Date | string;
    maxDate?: Date | string;
    disabledDates?: Array<Date | string>;
    isEntryDisabled?: (context: AttendanceEntryDisableContext) => boolean | string;
    allowBulkDayMark?: boolean;
    showDetailsEditor?: boolean;
    allowedStatuses?: AttendanceStatus[];
    statusLabels?: Partial<Record<AttendanceStatus, string>>;
    searchable?: boolean;
    showLegend?: boolean;
    showSummary?: boolean;
    showDailySummary?: boolean;
    framed?: boolean;
    loading?: boolean;
    labels?: Partial<AttendanceTrackerLabels>;
    onEntryChange?: (info: AttendanceChangeInfo) => void;
    onBulkDayChange?: (info: AttendanceBulkDayChangeInfo) => void;
}
/**
 * Weekly employee/worker attendance tracker with interactive calendar navigation,
 * status marking, hours/notes popover editor, and per-worker/daily summaries.
 */
export declare function AttendanceTracker({ employees, title, subtitle, actions, weekStart: controlledWeekStart, defaultWeekStart, onWeekChange, weekStartsOn, weekendDays, weekendStatus, holidays, locale, editable, editMode, disableFuture, minDate, maxDate, disabledDates, isEntryDisabled, allowBulkDayMark, showDetailsEditor, allowedStatuses, statusLabels, searchable, showLegend, showSummary, showDailySummary, framed, loading, labels: customLabels, onEntryChange, onBulkDayChange, }: AttendanceTrackerProps): import("react").JSX.Element;
//# sourceMappingURL=AttendanceTracker.d.ts.map