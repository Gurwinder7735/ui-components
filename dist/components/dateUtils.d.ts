/**
 * Formats a local Date into a YYYY-MM-DD key without UTC timezone shift.
 */
export declare function toDateKey(date: Date): string;
/**
 * Parses a YYYY-MM-DD string or Date into a local midnight Date.
 */
export declare function parseLocalDate(input: Date | string): Date;
/**
 * Checks whether a string is a valid YYYY-MM-DD calendar date key.
 */
export declare function isValidDateKey(value?: string): value is string;
/**
 * Adds a whole number of local calendar days to a Date.
 */
export declare function addDays(date: Date, days: number): Date;
/**
 * Adds whole calendar months to a year/month pair.
 */
export declare function addMonths(year: number, month: number, delta: number): {
    year: number;
    month: number;
};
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
 * Formats a YYYY-MM-DD key into a human-readable date string.
 */
export declare function formatDisplayDate(dateKey: string, locale?: string): string;
//# sourceMappingURL=dateUtils.d.ts.map