import type { Meta, StoryObj } from "@storybook/react-vite";
import { AttendanceTracker } from "./AttendanceTracker";
import {
  addDays,
  getStartOfWeek,
  toDateKey,
  type AttendanceEmployee,
} from "./attendanceUtils";

const currentMonday = getStartOfWeek(new Date(), 1);
const dayKey = (offset: number) => toDateKey(addDays(currentMonday, offset));

const sampleEmployees: AttendanceEmployee[] = [
  {
    id: "emp-1",
    name: "Aarav Sharma",
    role: "Site Supervisor",
    department: "Operations",
    entries: {
      [dayKey(0)]: { status: "present", hours: 8.5, checkIn: "08:55", checkOut: "17:25" },
      [dayKey(1)]: { status: "present", hours: 8, checkIn: "09:00", checkOut: "17:00" },
      [dayKey(2)]: { status: "remote", hours: 8, note: "Safety audit report" },
      [dayKey(3)]: { status: "present", hours: 9, checkIn: "08:45", checkOut: "17:45" },
      [dayKey(4)]: { status: "half-day", hours: 4, note: "Doctor appointment" },
    },
  },
  {
    id: "emp-2",
    name: "Maya Lin",
    role: "Frontend Engineer",
    department: "Product",
    entries: {
      [dayKey(0)]: { status: "remote", hours: 8 },
      [dayKey(1)]: { status: "present", hours: 8.5 },
      [dayKey(2)]: { status: "late", hours: 7.5, checkIn: "09:42", note: "Transit delay" },
      [dayKey(3)]: { status: "present", hours: 8 },
      [dayKey(4)]: { status: "present", hours: 8 },
    },
  },
  {
    id: "emp-3",
    name: "Carlos Mendez",
    role: "Machine Operator",
    department: "Plant A",
    entries: {
      [dayKey(0)]: { status: "present", hours: 8 },
      [dayKey(1)]: { status: "leave", note: "Approved PTO" },
      [dayKey(2)]: { status: "leave", note: "Approved PTO" },
      [dayKey(3)]: { status: "present", hours: 8 },
      [dayKey(4)]: { status: "present", hours: 8 },
      [dayKey(5)]: { status: "present", hours: 6, note: "Saturday shift" },
    },
  },
  {
    id: "emp-4",
    name: "Priya Nair",
    role: "QA Specialist",
    department: "Engineering",
    entries: {
      [dayKey(0)]: { status: "present", hours: 8 },
      [dayKey(1)]: { status: "present", hours: 8 },
      [dayKey(2)]: { status: "absent", note: "Unplanned sick day" },
      [dayKey(3)]: { status: "remote", hours: 8 },
      [dayKey(4)]: { status: "present", hours: 8 },
    },
  },
];

const meta = {
  title: "Data Display/AttendanceTracker",
  component: AttendanceTracker,
  tags: ["autodocs"],
  args: {
    title: "Team Weekly Attendance",
    subtitle: "Click any day cell to mark status or log hours; click a day header for bulk marking",
    employees: sampleEmployees,
    weekendDays: [0, 6],
    weekendStatus: "unmarked",
    disableFuture: false,
    editable: true,
    editMode: "popover",
    allowBulkDayMark: true,
    showDetailsEditor: true,
    searchable: true,
    showLegend: true,
    showSummary: true,
    showDailySummary: true,
  },
  argTypes: {
    editMode: { control: "select", options: ["popover", "cycle"] },
    weekStartsOn: { control: "select", options: [1, 0] },
    weekendStatus: {
      control: "select",
      options: ["unmarked", "holiday", "present", "absent", "leave"],
    },
  },
} satisfies Meta<typeof AttendanceTracker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SixDayWorkweekAndHolidays: Story = {
  args: {
    title: "6-Day Workweek (Sunday Off + Public Holiday)",
    subtitle: "Configured via weekendDays={[0]}, weekendStatus='holiday', and holidays prop",
    weekendDays: [0],
    weekendStatus: "holiday",
    holidays: [{ date: dayKey(2), label: "Company Holiday" }],
    editMode: "cycle",
    allowedStatuses: ["present", "half-day", "absent", "leave", "holiday", "unmarked"],
    showDetailsEditor: false,
  },
};

export const LockedAndFutureDisabled: Story = {
  args: {
    title: "Locked Payroll & Future-Restricted Attendance",
    subtitle:
      "Future dates are disabled (disableFuture), Monday is frozen (disabledDates), and approved leave / holidays are locked",
    disableFuture: true,
    disabledDates: [dayKey(0)],
    weekendDays: [0],
    weekendStatus: "holiday",
    isEntryDisabled: ({ record }) =>
      record.status === "leave" ? "Approved leave is locked" : false,
  },
};

export const ReadOnlyAuditView: Story = {
  args: {
    title: "Payroll Lock View (Read-Only)",
    subtitle: "Hover any cell to inspect logged hours and notes",
    weekendDays: [0, 6],
    weekendStatus: "holiday",
    editable: false,
  },
};
