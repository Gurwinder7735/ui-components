"use client";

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
 * Checks whether a string is a valid YYYY-MM-DD calendar date key.
 */
export function isValidDateKey(value?: string): value is string {
  if (!value) return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(y, m - 1, d);
  return (
    dt.getFullYear() === y &&
    dt.getMonth() === m - 1 &&
    dt.getDate() === d
  );
}

/**
 * Adds a whole number of local calendar days to a Date.
 */
export function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/**
 * Adds whole calendar months to a year/month pair.
 */
export function addMonths(
  year: number,
  month: number,
  delta: number,
): { year: number; month: number } {
  const next = new Date(year, month + delta, 1);
  return { year: next.getFullYear(), month: next.getMonth() };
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
 * Formats a YYYY-MM-DD key into a human-readable date string.
 */
export function formatDisplayDate(dateKey: string, locale?: string): string {
  if (!isValidDateKey(dateKey)) return "";
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parseLocalDate(dateKey));
}
