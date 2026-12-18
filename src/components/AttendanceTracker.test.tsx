import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AttendanceTracker } from "./AttendanceTracker";
import { addDays, getStartOfWeek, toDateKey } from "./dateUtils";
import { renderWithTheme } from "../test/renderWithTheme";

describe("AttendanceTracker", () => {
  const monday = getStartOfWeek(new Date(), 1);
  const monKey = toDateKey(monday);
  const tueKey = toDateKey(addDays(monday, 1));
  const sunKey = toDateKey(addDays(monday, 6));

  const employees = [
    {
      id: "e1",
      name: "Aarav Sharma",
      role: "Engineer",
      entries: {
        [monKey]: { status: "present" as const, hours: 8 },
        [tueKey]: { status: "leave" as const, locked: true },
      },
    },
    {
      id: "e2",
      name: "Maya Lin",
      role: "Designer",
      entries: {
        [monKey]: { status: "remote" as const, hours: 8 },
      },
    },
  ];

  it("supports configurable weekendDays and weekendStatus without forcing Sat/Sun holidays", () => {
    renderWithTheme(
      <AttendanceTracker
        employees={employees}
        weekStart={monday}
        weekendDays={[0]}
        weekendStatus="holiday"
      />,
    );

    const sunCell = screen.getByRole("button", {
      name: `Aarav Sharma, ${sunKey}: Holiday`,
    });
    expect(sunCell).toBeInTheDocument();
  });

  it("locks disabledDates and record.locked entries and skips them during bulk mark", () => {
    const onBulkDayChange = vi.fn();
    renderWithTheme(
      <AttendanceTracker
        employees={employees}
        weekStart={monday}
        disabledDates={[monKey]}
        onBulkDayChange={onBulkDayChange}
      />,
    );

    // Locked record on Tuesday cannot be clicked
    const lockedLeaveBtn = screen.getByRole("button", {
      name: new RegExp(`Aarav Sharma, ${tueKey}: On Leave`),
    });
    expect(lockedLeaveBtn).toBeDisabled();

    // Locked Monday cell is disabled
    const lockedMonBtn = screen.getByRole("button", {
      name: new RegExp(`Aarav Sharma, ${monKey}: Present`),
    });
    expect(lockedMonBtn).toBeDisabled();

    // Bulk mark on Tuesday only marks unlocked employee e2
    const tueHeader = screen.getByText(String(addDays(monday, 1).getDate()));
    fireEvent.click(tueHeader);
    fireEvent.click(screen.getByRole("button", { name: "Present" }));

    expect(onBulkDayChange).toHaveBeenCalledWith({
      date: tueKey,
      status: "present",
      employeeIds: ["e2"],
    });
  });

  it("cycles status in 1-click cycle mode", () => {
    const onEntryChange = vi.fn();
    renderWithTheme(
      <AttendanceTracker
        employees={employees}
        weekStart={monday}
        editMode="cycle"
        allowedStatuses={["present", "absent", "unmarked"]}
        onEntryChange={onEntryChange}
      />,
    );

    fireEvent.click(
      screen.getByRole("button", { name: `Aarav Sharma, ${monKey}: Present` }),
    );
    expect(onEntryChange).toHaveBeenCalledWith(
      expect.objectContaining({
        employeeId: "e1",
        date: monKey,
        record: expect.objectContaining({ status: "absent" }),
      }),
    );
  });
});
