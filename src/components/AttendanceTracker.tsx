"use client";

import ChevronLeftRounded from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import CalendarTodayRounded from "@mui/icons-material/CalendarTodayRounded";
import LockRounded from "@mui/icons-material/LockRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Popover from "@mui/material/Popover";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { useMemo, useState, type ReactNode } from "react";
import { Avatar } from "./Avatar";
import { EmptyState } from "./EmptyState";
import { SearchInput } from "./SearchInput";
import { Skeleton } from "./Skeleton";
import {
  ATTENDANCE_STATUS_META,
  DEFAULT_ALLOWED_STATUSES,
  addDays,
  formatWeekRangeLabel,
  getMonthCalendarGrid,
  getStartOfWeek,
  getWeekDays,
  normalizeAttendanceRecord,
  parseLocalDate,
  resolveAttendanceColors,
  toDateKey,
  type AttendanceEmployee,
  type AttendanceHoliday,
  type AttendanceRecord,
  type AttendanceStatus,
  type AttendanceWeekday,
} from "./attendanceUtils";
import { tokens } from "../tokens";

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

export const defaultAttendanceTrackerLabels: Required<AttendanceTrackerLabels> = {
  employeeColumn: "Employee",
  summaryColumn: "Weekly",
  dailyTotalLabel: "Daily Present",
  today: "Today",
  previousWeek: "Previous week",
  nextWeek: "Next week",
  pickDate: "Jump to date",
  searchPlaceholder: "Filter employees...",
  emptyTitle: "No employees found",
  noSearchResults: "No employees match your search.",
  hoursLabel: "Hours",
  checkInLabel: "In",
  checkOutLabel: "Out",
  noteLabel: "Note",
  saveDetails: "Apply",
  markAllPrefix: "Mark all",
  presentUnit: "d",
  lockedHint: "Locked",
  futureDateHint: "Future date cannot be edited",
};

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

interface ActiveCellTarget {
  anchorEl: HTMLElement;
  employee: AttendanceEmployee;
  dateKey: string;
  record: AttendanceRecord;
}

interface BulkDayTarget {
  anchorEl: HTMLElement;
  dateKey: string;
  dayLabel: string;
}

/**
 * Weekly employee/worker attendance tracker with interactive calendar navigation,
 * status marking, hours/notes popover editor, and per-worker/daily summaries.
 */
export function AttendanceTracker({
  employees,
  title = "Weekly Attendance",
  subtitle,
  actions,
  weekStart: controlledWeekStart,
  defaultWeekStart,
  onWeekChange,
  weekStartsOn = 1,
  weekendDays = [0, 6],
  weekendStatus = "unmarked",
  holidays = [],
  locale,
  editable = true,
  editMode = "popover",
  disableFuture = false,
  minDate,
  maxDate,
  disabledDates = [],
  isEntryDisabled,
  allowBulkDayMark = true,
  showDetailsEditor = true,
  allowedStatuses = DEFAULT_ALLOWED_STATUSES,
  statusLabels,
  searchable = true,
  showLegend = true,
  showSummary = true,
  showDailySummary = true,
  framed = true,
  loading = false,
  labels: customLabels,
  onEntryChange,
  onBulkDayChange,
}: AttendanceTrackerProps) {
  const theme = useTheme();
  const labels = { ...defaultAttendanceTrackerLabels, ...customLabels };

  const [internalWeekStart, setInternalWeekStart] = useState<Date>(() =>
    getStartOfWeek(
      defaultWeekStart ? parseLocalDate(defaultWeekStart) : new Date(),
      weekStartsOn,
    ),
  );

  const activeWeekStart = useMemo(
    () =>
      controlledWeekStart !== undefined
        ? getStartOfWeek(parseLocalDate(controlledWeekStart), weekStartsOn)
        : internalWeekStart,
    [controlledWeekStart, internalWeekStart, weekStartsOn],
  );

  const [localOverrides, setLocalOverrides] = useState<
    Record<string, AttendanceRecord>
  >({});
  const [searchQuery, setSearchQuery] = useState("");

  const [calendarAnchor, setCalendarAnchor] = useState<HTMLElement | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<{ year: number; month: number }>(() => ({
    year: activeWeekStart.getFullYear(),
    month: activeWeekStart.getMonth(),
  }));

  const [activeCell, setActiveCell] = useState<ActiveCellTarget | null>(null);
  const [draftHours, setDraftHours] = useState("");
  const [draftCheckIn, setDraftCheckIn] = useState("");
  const [draftCheckOut, setDraftCheckOut] = useState("");
  const [draftNote, setDraftNote] = useState("");

  const [bulkDayTarget, setBulkDayTarget] = useState<BulkDayTarget | null>(null);

  const todayKey = toDateKey(new Date());
  const weekDays = useMemo(() => getWeekDays(activeWeekStart), [activeWeekStart]);
  const weekEndKey = toDateKey(weekDays[6]);
  const weekStartKey = toDateKey(weekDays[0]);

  const weekendSet = useMemo(
    () => new Set<number>(weekendDays),
    [weekendDays],
  );

  const holidayMap = useMemo(() => {
    const map = new Map<string, AttendanceHoliday>();
    holidays.forEach((item) => {
      if (typeof item === "string") {
        map.set(toDateKey(parseLocalDate(item)), { date: item });
      } else {
        map.set(toDateKey(parseLocalDate(item.date)), item);
      }
    });
    return map;
  }, [holidays]);

  const minDateKey = useMemo(
    () => (minDate !== undefined ? toDateKey(parseLocalDate(minDate)) : undefined),
    [minDate],
  );

  const maxDateKey = useMemo(
    () => (maxDate !== undefined ? toDateKey(parseLocalDate(maxDate)) : undefined),
    [maxDate],
  );

  const disabledDateSet = useMemo(
    () => new Set(disabledDates.map((d) => toDateKey(parseLocalDate(d)))),
    [disabledDates],
  );

  const getDateLockReason = (dateKey: string): string | undefined => {
    if (disableFuture && dateKey > todayKey) {
      return labels.futureDateHint;
    }
    if (minDateKey && dateKey < minDateKey) {
      return labels.lockedHint;
    }
    if (maxDateKey && dateKey > maxDateKey) {
      return labels.lockedHint;
    }
    if (disabledDateSet.has(dateKey)) {
      return labels.lockedHint;
    }
    return undefined;
  };

  const getCellLockState = (
    emp: AttendanceEmployee,
    dateKey: string,
    record: AttendanceRecord,
  ): { disabled: boolean; reason?: string } => {
    if (!editable) {
      return { disabled: true };
    }
    if (emp.locked || record.locked) {
      return { disabled: true, reason: labels.lockedHint };
    }
    const dateReason = getDateLockReason(dateKey);
    if (dateReason) {
      return { disabled: true, reason: dateReason };
    }
    if (isEntryDisabled) {
      const custom = isEntryDisabled({
        employee: emp,
        date: dateKey,
        record,
        isFuture: dateKey > todayKey,
      });
      if (typeof custom === "string" && custom.trim().length > 0) {
        return { disabled: true, reason: custom };
      }
      if (custom === true) {
        return { disabled: true, reason: labels.lockedHint };
      }
    }
    return { disabled: false };
  };

  const resolveStatusLabel = (status: AttendanceStatus) =>
    statusLabels?.[status] ?? ATTENDANCE_STATUS_META[status].defaultLabel;

  const setWeekStart = (nextDate: Date) => {
    const normalized = getStartOfWeek(nextDate, weekStartsOn);
    if (controlledWeekStart === undefined) {
      setInternalWeekStart(normalized);
    }
    onWeekChange?.(normalized);
  };

  const getEmployeeRecord = (
    emp: AttendanceEmployee,
    dateKey: string,
  ): AttendanceRecord => {
    const overrideKey = `${emp.id}:${dateKey}`;
    if (!onEntryChange && localOverrides[overrideKey]) {
      return localOverrides[overrideKey];
    }
    const explicit = emp.entries?.[dateKey];
    if (explicit !== undefined) {
      return normalizeAttendanceRecord(explicit);
    }
    const holiday = holidayMap.get(dateKey);
    if (holiday) {
      return {
        status: holiday.status ?? "holiday",
        note: holiday.label,
      };
    }
    const dayOfWeek = parseLocalDate(dateKey).getDay();
    if (weekendSet.has(dayOfWeek) && weekendStatus !== "unmarked") {
      return { status: weekendStatus };
    }
    return { status: "unmarked" };
  };

  const commitRecordChange = (
    emp: AttendanceEmployee,
    dateKey: string,
    nextRecord: AttendanceRecord,
  ) => {
    const previousRecord = getEmployeeRecord(emp, dateKey);
    if (onEntryChange) {
      onEntryChange({
        employeeId: emp.id,
        employee: emp,
        date: dateKey,
        record: nextRecord,
        previousRecord,
      });
    } else {
      setLocalOverrides((prev) => ({
        ...prev,
        [`${emp.id}:${dateKey}`]: nextRecord,
      }));
    }
  };

  const handleBulkMark = (dateKey: string, status: AttendanceStatus) => {
    const unlockedEmployees = filteredEmployees.filter((emp) => {
      const current = getEmployeeRecord(emp, dateKey);
      return !getCellLockState(emp, dateKey, current).disabled;
    });
    if (unlockedEmployees.length === 0) {
      setBulkDayTarget(null);
      return;
    }
    const targetIds = unlockedEmployees.map((e) => e.id);
    if (onBulkDayChange) {
      onBulkDayChange({ date: dateKey, status, employeeIds: targetIds });
    } else {
      unlockedEmployees.forEach((emp) => {
        const current = getEmployeeRecord(emp, dateKey);
        commitRecordChange(emp, dateKey, { ...current, status });
      });
    }
    setBulkDayTarget(null);
  };

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return employees;
    return employees.filter(
      (emp) =>
        emp.name.toLowerCase().includes(q) ||
        emp.role?.toLowerCase().includes(q) ||
        emp.department?.toLowerCase().includes(q),
    );
  }, [employees, searchQuery]);

  const handleCellClick = (
    e: React.MouseEvent<HTMLElement>,
    emp: AttendanceEmployee,
    dateKey: string,
    record: AttendanceRecord,
  ) => {
    if (getCellLockState(emp, dateKey, record).disabled) return;

    if (editMode === "cycle") {
      const idx = allowedStatuses.indexOf(record.status);
      const nextStatus =
        allowedStatuses[(idx + 1) % Math.max(1, allowedStatuses.length)];
      commitRecordChange(emp, dateKey, { ...record, status: nextStatus });
      return;
    }

    setActiveCell({
      anchorEl: e.currentTarget,
      employee: emp,
      dateKey,
      record,
    });
    setDraftHours(record.hours !== undefined ? String(record.hours) : "");
    setDraftCheckIn(record.checkIn ?? "");
    setDraftCheckOut(record.checkOut ?? "");
    setDraftNote(record.note ?? "");
  };

  const buildDraftPayload = (status: AttendanceStatus): AttendanceRecord => {
    const parsedHours = draftHours.trim() ? Number(draftHours) : undefined;
    return {
      status,
      hours:
        parsedHours !== undefined && Number.isFinite(parsedHours)
          ? parsedHours
          : undefined,
      checkIn: draftCheckIn.trim() || undefined,
      checkOut: draftCheckOut.trim() || undefined,
      note: draftNote.trim() || undefined,
    };
  };

  const openCalendar = (e: React.MouseEvent<HTMLElement>) => {
    setCalendarMonth({
      year: activeWeekStart.getFullYear(),
      month: activeWeekStart.getMonth(),
    });
    setCalendarAnchor(e.currentTarget);
  };

  const calendarGridDays = useMemo(
    () =>
      getMonthCalendarGrid(
        calendarMonth.year,
        calendarMonth.month,
        weekStartsOn,
      ),
    [calendarMonth.year, calendarMonth.month, weekStartsOn],
  );

  const monthHeaderLabel = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
      }).format(new Date(calendarMonth.year, calendarMonth.month, 1)),
    [calendarMonth.year, calendarMonth.month, locale],
  );

  const weekdayShortLabels = useMemo(
    () =>
      weekDays.map((d) =>
        new Intl.DateTimeFormat(locale, { weekday: "short" }).format(d),
      ),
    [weekDays, locale],
  );

  const dailyPresentCounts = useMemo(
    () =>
      weekDays.map((day) => {
        const key = toDateKey(day);
        return filteredEmployees.reduce((sum, emp) => {
          const rec = getEmployeeRecord(emp, key);
          return sum + ATTENDANCE_STATUS_META[rec.status].countAsPresentWeight;
        }, 0);
      }),
    [weekDays, filteredEmployees, localOverrides, employees],
  );

  const content = (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          {title ? (
            <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
          ) : null}
          {subtitle ? (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              {subtitle}
            </Typography>
          ) : null}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              border: 1,
              borderColor: "divider",
              borderRadius: 1.5,
              px: 0.5,
              py: 0.25,
              bgcolor: "background.paper",
            }}
          >
            <Tooltip title={labels.previousWeek}>
              <IconButton
                size="small"
                aria-label={labels.previousWeek}
                onClick={() => setWeekStart(addDays(activeWeekStart, -7))}
              >
                <ChevronLeftRounded fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title={labels.pickDate}>
              <Button
                size="small"
                variant="text"
                onClick={openCalendar}
                startIcon={<CalendarTodayRounded sx={{ fontSize: 15 }} />}
                sx={{
                  px: 1.25,
                  fontWeight: 600,
                  color: "text.primary",
                  whiteSpace: "nowrap",
                }}
              >
                {formatWeekRangeLabel(activeWeekStart, locale)}
              </Button>
            </Tooltip>

            <Tooltip title={labels.nextWeek}>
              <IconButton
                size="small"
                aria-label={labels.nextWeek}
                onClick={() => setWeekStart(addDays(activeWeekStart, 7))}
              >
                <ChevronRightRounded fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          <Button
            size="small"
            variant="outlined"
            onClick={() => setWeekStart(new Date())}
            sx={{ borderRadius: 1.5 }}
          >
            {labels.today}
          </Button>

          {actions}
        </Box>
      </Box>

      {(searchable || showLegend) && !loading ? (
        <Box
          sx={{
            display: "flex",
            alignItems: { xs: "stretch", lg: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", lg: "row" },
            gap: 1.5,
          }}
        >
          {searchable ? (
            <Box sx={{ width: { xs: "100%", sm: 260 } }}>
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder={labels.searchPlaceholder}
              />
            </Box>
          ) : (
            <span />
          )}

          {showLegend ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              {allowedStatuses
                .filter((st) => st !== "unmarked")
                .map((status) => {
                  const meta = ATTENDANCE_STATUS_META[status];
                  const colors = resolveAttendanceColors(status, theme);
                  return (
                    <Box
                      key={status}
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.6,
                        px: 1,
                        py: 0.35,
                        borderRadius: 999,
                        border: 1,
                        borderColor: colors.borderColor,
                        bgcolor: colors.bgcolor,
                        color: colors.color,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{ fontWeight: 700, lineHeight: 1 }}
                      >
                        {meta.shortLabel}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ fontWeight: 500, lineHeight: 1 }}
                      >
                        {resolveStatusLabel(status)}
                      </Typography>
                    </Box>
                  );
                })}
            </Box>
          ) : null}
        </Box>
      ) : null}

      {loading ? (
        <Skeleton variant="table" rows={5} columns={8} />
      ) : filteredEmployees.length === 0 ? (
        <EmptyState
          title={
            employees.length === 0 ? labels.emptyTitle : labels.noSearchResults
          }
          icon="users"
          compact
        />
      ) : (
        <TableContainer
          component={Paper}
          variant="outlined"
          sx={{ borderRadius: 2, overflowX: "auto" }}
        >
          <Table size="small" aria-label={title}>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    minWidth: 200,
                    fontWeight: 600,
                    position: "sticky",
                    left: 0,
                    zIndex: 2,
                    bgcolor: "background.paper",
                    borderRight: 1,
                    borderColor: "divider",
                  }}
                >
                  {labels.employeeColumn}
                </TableCell>

                {weekDays.map((day) => {
                  const dateKey = toDateKey(day);
                  const isToday = dateKey === todayKey;
                  const holiday = holidayMap.get(dateKey);
                  const isWeekend = weekendSet.has(day.getDay()) || Boolean(holiday);
                  const dateLockReason = getDateLockReason(dateKey);
                  const hasUnlockedEmployee = filteredEmployees.some((emp) => {
                    const rec = getEmployeeRecord(emp, dateKey);
                    return !getCellLockState(emp, dateKey, rec).disabled;
                  });
                  const canBulkMarkDay =
                    editable &&
                    allowBulkDayMark &&
                    !dateLockReason &&
                    hasUnlockedEmployee;
                  const dayName = new Intl.DateTimeFormat(locale, {
                    weekday: "short",
                  }).format(day);
                  const dayNum = day.getDate();

                  return (
                    <TableCell
                      key={dateKey}
                      align="center"
                      title={dateLockReason ?? holiday?.label}
                      onClick={
                        canBulkMarkDay
                          ? (e) =>
                              setBulkDayTarget({
                                anchorEl: e.currentTarget,
                                dateKey,
                                dayLabel: `${dayName} ${dayNum}`,
                              })
                          : undefined
                      }
                      sx={{
                        minWidth: 84,
                        py: 1.25,
                        cursor: canBulkMarkDay ? "pointer" : "default",
                        bgcolor: isToday
                          ? alpha(theme.palette.primary.main, 0.08)
                          : isWeekend
                            ? alpha(theme.palette.action.hover, 0.6)
                            : "background.paper",
                        borderBottom: isToday
                          ? `2px solid ${theme.palette.primary.main}`
                          : undefined,
                        "&:hover": canBulkMarkDay
                          ? { bgcolor: alpha(theme.palette.primary.main, 0.12) }
                          : undefined,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          fontWeight: 600,
                          color: isToday ? "primary.main" : "text.secondary",
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {dayName}
                      </Typography>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                          color: isToday ? "primary.main" : "text.primary",
                        }}
                      >
                        {dayNum}
                      </Typography>
                      {holiday?.label ? (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{
                            display: "block",
                            fontSize: "0.65rem",
                            lineHeight: 1.1,
                            maxWidth: 78,
                            mx: "auto",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {holiday.label}
                        </Typography>
                      ) : null}
                    </TableCell>
                  );
                })}

                {showSummary ? (
                  <TableCell
                    align="right"
                    sx={{
                      minWidth: 100,
                      fontWeight: 600,
                      borderLeft: 1,
                      borderColor: "divider",
                    }}
                  >
                    {labels.summaryColumn}
                  </TableCell>
                ) : null}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredEmployees.map((emp) => {
                let presentDays = 0;
                let totalHours = 0;
                let hasAnyHours = false;

                weekDays.forEach((day) => {
                  const rec = getEmployeeRecord(emp, toDateKey(day));
                  presentDays +=
                    ATTENDANCE_STATUS_META[rec.status].countAsPresentWeight;
                  if (rec.hours !== undefined) {
                    totalHours += rec.hours;
                    hasAnyHours = true;
                  }
                });

                return (
                  <TableRow key={emp.id} hover>
                    <TableCell
                      sx={{
                        position: "sticky",
                        left: 0,
                        zIndex: 1,
                        bgcolor: "background.paper",
                        borderRight: 1,
                        borderColor: "divider",
                        py: 1.25,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                        <Avatar
                          name={emp.name}
                          src={emp.avatarSrc}
                          size="sm"
                        />
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {emp.name}
                          </Typography>
                          {emp.role || emp.department ? (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              sx={{
                                display: "block",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {[emp.role, emp.department]
                                .filter(Boolean)
                                .join(" · ")}
                            </Typography>
                          ) : null}
                        </Box>
                      </Box>
                    </TableCell>

                    {weekDays.map((day) => {
                      const dateKey = toDateKey(day);
                      const rec = getEmployeeRecord(emp, dateKey);
                      const meta = ATTENDANCE_STATUS_META[rec.status];
                      const colors = resolveAttendanceColors(rec.status, theme);
                      const isToday = dateKey === todayKey;
                      const isWeekend =
                        weekendSet.has(day.getDay()) || holidayMap.has(dateKey);
                      const lockState = getCellLockState(emp, dateKey, rec);
                      const isLockedCell = editable && lockState.disabled;

                      const tooltipLines = [
                        resolveStatusLabel(rec.status),
                        rec.hours !== undefined ? `${rec.hours}h` : null,
                        rec.checkIn || rec.checkOut
                          ? `${rec.checkIn ?? "—"} – ${rec.checkOut ?? "—"}`
                          : null,
                        rec.note ?? null,
                        isLockedCell ? lockState.reason : null,
                      ].filter(Boolean);

                      const pill = (
                        <Box
                          component={editable ? "button" : "div"}
                          type={editable ? "button" : undefined}
                          disabled={editable ? lockState.disabled : undefined}
                          aria-label={`${emp.name}, ${dateKey}: ${resolveStatusLabel(rec.status)}${isLockedCell && lockState.reason ? ` (${lockState.reason})` : ""}`}
                          onClick={(e: React.MouseEvent<HTMLElement>) =>
                            handleCellClick(e, emp, dateKey, rec)
                          }
                          sx={{
                            position: "relative",
                            width: "100%",
                            minHeight: 38,
                            px: 1,
                            py: 0.5,
                            borderRadius: 1.5,
                            border: 1,
                            borderStyle:
                              rec.status === "unmarked" ? "dashed" : "solid",
                            borderColor: colors.borderColor,
                            bgcolor: colors.bgcolor,
                            color: colors.color,
                            opacity: isLockedCell ? 0.68 : 1,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: "inherit",
                            cursor: !editable
                              ? "default"
                              : lockState.disabled
                                ? "not-allowed"
                                : "pointer",
                            transition:
                              "transform 120ms ease, box-shadow 120ms ease",
                            "&:hover":
                              editable && !lockState.disabled
                                ? {
                                    transform: "translateY(-1px)",
                                    boxShadow: theme.shadows[1],
                                  }
                                : undefined,
                          }}
                        >
                          {isLockedCell ? (
                            <LockRounded
                              aria-hidden="true"
                              sx={{
                                position: "absolute",
                                top: 3,
                                right: 3,
                                fontSize: 10,
                                opacity: 0.7,
                              }}
                            />
                          ) : null}
                          <Typography
                            variant="caption"
                            sx={{
                              fontWeight: 700,
                              lineHeight: 1.1,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {meta.shortLabel}
                          </Typography>
                          {rec.hours !== undefined ? (
                            <Typography
                              variant="caption"
                              sx={{
                                fontSize: "0.65rem",
                                lineHeight: 1.1,
                                opacity: 0.85,
                                fontVariantNumeric: "tabular-nums",
                              }}
                            >
                              {rec.hours}h
                            </Typography>
                          ) : null}
                        </Box>
                      );

                      return (
                        <TableCell
                          key={dateKey}
                          align="center"
                          sx={{
                            p: 0.75,
                            bgcolor: isToday
                              ? alpha(theme.palette.primary.main, 0.04)
                              : isWeekend
                                ? alpha(theme.palette.action.hover, 0.35)
                                : undefined,
                          }}
                        >
                          {tooltipLines.length > 0 ? (
                            <Tooltip
                              title={tooltipLines.join(" · ")}
                              arrow
                            >
                              {pill}
                            </Tooltip>
                          ) : (
                            pill
                          )}
                        </TableCell>
                      );
                    })}

                    {showSummary ? (
                      <TableCell
                        align="right"
                        sx={{
                          borderLeft: 1,
                          borderColor: "divider",
                          py: 1,
                        }}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            fontWeight: 700,
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {presentDays}
                          {labels.presentUnit}
                        </Typography>
                        {hasAnyHours ? (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                              display: "block",
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {totalHours}h
                          </Typography>
                        ) : null}
                      </TableCell>
                    ) : null}
                  </TableRow>
                );
              })}

              {showDailySummary ? (
                <TableRow
                  sx={{
                    bgcolor: alpha(theme.palette.action.hover, 0.45),
                  }}
                >
                  <TableCell
                    sx={{
                      position: "sticky",
                      left: 0,
                      zIndex: 1,
                      bgcolor: "background.paper",
                      borderRight: 1,
                      borderColor: "divider",
                      fontWeight: 600,
                    }}
                  >
                    <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                      {labels.dailyTotalLabel}
                    </Typography>
                  </TableCell>
                  {dailyPresentCounts.map((count, idx) => (
                    <TableCell key={idx} align="center">
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 700,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {count}/{filteredEmployees.length}
                      </Typography>
                    </TableCell>
                  ))}
                  {showSummary ? (
                    <TableCell
                      align="right"
                      sx={{ borderLeft: 1, borderColor: "divider" }}
                    >
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
                      >
                        {dailyPresentCounts.reduce((a, b) => a + b, 0)}
                        {labels.presentUnit}
                      </Typography>
                    </TableCell>
                  ) : null}
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Mini MUI Month Calendar Popover for jumping to any week */}
      <Popover
        open={Boolean(calendarAnchor)}
        anchorEl={calendarAnchor}
        onClose={() => setCalendarAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        slotProps={{
          paper: {
            sx: { p: 2, width: 296, borderRadius: 2 },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <IconButton
            size="small"
            onClick={() =>
              setCalendarMonth((prev) =>
                prev.month === 0
                  ? { year: prev.year - 1, month: 11 }
                  : { year: prev.year, month: prev.month - 1 },
              )
            }
          >
            <ChevronLeftRounded fontSize="small" />
          </IconButton>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {monthHeaderLabel}
          </Typography>
          <IconButton
            size="small"
            onClick={() =>
              setCalendarMonth((prev) =>
                prev.month === 11
                  ? { year: prev.year + 1, month: 0 }
                  : { year: prev.year, month: prev.month + 1 },
              )
            }
          >
            <ChevronRightRounded fontSize="small" />
          </IconButton>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 0.5,
            mb: 0.5,
          }}
        >
          {weekdayShortLabels.map((lbl, idx) => (
            <Typography
              key={idx}
              variant="caption"
              color="text.secondary"
              align="center"
              sx={{ fontWeight: 600 }}
            >
              {lbl.slice(0, 2)}
            </Typography>
          ))}
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 0.5,
          }}
        >
          {calendarGridDays.map((day) => {
            const key = toDateKey(day);
            const inMonth = day.getMonth() === calendarMonth.month;
            const inActiveWeek = key >= weekStartKey && key <= weekEndKey;
            const isToday = key === todayKey;

            return (
              <Box
                key={key}
                component="button"
                type="button"
                onClick={() => {
                  setWeekStart(day);
                  setCalendarAnchor(null);
                }}
                sx={{
                  height: 34,
                  border: isToday ? 1 : 0,
                  borderColor: "primary.main",
                  borderRadius: 1,
                  bgcolor: inActiveWeek
                    ? alpha(theme.palette.primary.main, 0.14)
                    : "transparent",
                  color: !inMonth
                    ? "text.disabled"
                    : inActiveWeek
                      ? "primary.main"
                      : "text.primary",
                  fontWeight: inActiveWeek || isToday ? 700 : 400,
                  fontSize: "0.78rem",
                  fontVariantNumeric: "tabular-nums",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  "&:hover": {
                    bgcolor: alpha(theme.palette.primary.main, 0.22),
                  },
                }}
              >
                {day.getDate()}
              </Box>
            );
          })}
        </Box>
      </Popover>

      {/* Cell Status & Hours/Notes Popover Editor */}
      <Popover
        open={Boolean(activeCell)}
        anchorEl={activeCell?.anchorEl ?? null}
        onClose={() => setActiveCell(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        slotProps={{
          paper: {
            sx: { p: 2, width: 288, borderRadius: 2 },
          },
        }}
      >
        {activeCell ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {activeCell.employee.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {activeCell.dateKey}
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 0.75,
              }}
            >
              {allowedStatuses.map((status) => {
                const meta = ATTENDANCE_STATUS_META[status];
                const colors = resolveAttendanceColors(status, theme);
                const selected = activeCell.record.status === status;

                return (
                  <Box
                    key={status}
                    component="button"
                    type="button"
                    onClick={() => {
                      const nextPayload = buildDraftPayload(status);
                      commitRecordChange(
                        activeCell.employee,
                        activeCell.dateKey,
                        nextPayload,
                      );
                      setActiveCell(null);
                    }}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.75,
                      px: 1,
                      py: 0.75,
                      borderRadius: 1.25,
                      border: selected ? 2 : 1,
                      borderColor: selected
                        ? theme.palette.primary.main
                        : colors.borderColor,
                      bgcolor: colors.bgcolor,
                      color: colors.color,
                      cursor: "pointer",
                      fontFamily: "inherit",
                      textAlign: "left",
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 700 }}>
                      {meta.shortLabel}
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 500 }}>
                      {resolveStatusLabel(status)}
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            {showDetailsEditor ? (
              <>
                <Divider />
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 1,
                  }}
                >
                  <TextField
                    size="small"
                    type="number"
                    label={labels.hoursLabel}
                    value={draftHours}
                    onChange={(e) => setDraftHours(e.target.value)}
                    slotProps={{ htmlInput: { min: 0, max: 24, step: 0.5 } }}
                  />
                  <TextField
                    size="small"
                    label={labels.checkInLabel}
                    placeholder="09:00"
                    value={draftCheckIn}
                    onChange={(e) => setDraftCheckIn(e.target.value)}
                  />
                  <TextField
                    size="small"
                    label={labels.checkOutLabel}
                    placeholder="17:30"
                    value={draftCheckOut}
                    onChange={(e) => setDraftCheckOut(e.target.value)}
                  />
                </Box>
                <TextField
                  size="small"
                  label={labels.noteLabel}
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  fullWidth
                />
                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => {
                      const nextPayload = buildDraftPayload(
                        activeCell.record.status,
                      );
                      commitRecordChange(
                        activeCell.employee,
                        activeCell.dateKey,
                        nextPayload,
                      );
                      setActiveCell(null);
                    }}
                  >
                    {labels.saveDetails}
                  </Button>
                </Box>
              </>
            ) : null}
          </Box>
        ) : null}
      </Popover>

      {/* Bulk Day Mark Popover */}
      <Popover
        open={Boolean(bulkDayTarget)}
        anchorEl={bulkDayTarget?.anchorEl ?? null}
        onClose={() => setBulkDayTarget(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        slotProps={{
          paper: {
            sx: { p: 1.5, width: 210, borderRadius: 2 },
          },
        }}
      >
        {bulkDayTarget ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
              {labels.markAllPrefix} ({bulkDayTarget.dayLabel})
            </Typography>
            {allowedStatuses.map((status) => (
              <Button
                key={status}
                size="small"
                variant="text"
                sx={{ justifyContent: "flex-start" }}
                onClick={() => handleBulkMark(bulkDayTarget.dateKey, status)}
              >
                {resolveStatusLabel(status)}
              </Button>
            ))}
          </Box>
        ) : null}
      </Popover>
    </Box>
  );

  if (!framed) {
    return content;
  }

  return (
    <Paper
      variant="outlined"
      sx={(t) => {
        if (t.surfaceStyle === "neumorphic" && t.neumorphic) {
          return {
            p: 3,
            borderRadius: 3,
            boxShadow: t.neumorphic.raisedMd,
          };
        }
        const translucent =
          t.surfaceStyle === "liquid-glass"
            ? t.liquidGlass
            : t.surfaceStyle === "glass"
              ? t.glass
              : undefined;
        if (translucent) {
          return {
            p: 3,
            borderRadius: t.surfaceStyle === "liquid-glass" ? 4 : 3,
            boxShadow: translucent.shadowMd,
            backdropFilter: translucent.blur,
            WebkitBackdropFilter: translucent.blur,
          };
        }
        if (t.surfaceStyle === "clay" && t.clay) {
          return {
            p: 3,
            borderRadius: 4,
            boxShadow: t.clay.clayMd,
          };
        }
        const shadows = t.tokens?.spacing.shadows ?? tokens.spacing.shadows;
        return {
          p: 3,
          borderRadius: 2.5,
          boxShadow: shadows.sm,
        };
      }}
    >
      {content}
    </Paper>
  );
}
