import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DatePicker } from "./DatePicker";
import { DateRangePicker } from "./DateRangePicker";
import { toDateKey } from "./dateUtils";
import { renderWithTheme } from "../test/renderWithTheme";

describe("DatePicker (MUI X)", () => {
  it("opens calendar popover and emits selected ISO date", () => {
    const onChange = vi.fn();
    renderWithTheme(
      <DatePicker label="Deadline" defaultValue="2026-12-10" onChange={onChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: /choose date/i }));
    fireEvent.click(screen.getByRole("gridcell", { name: "18" }));

    expect(onChange).toHaveBeenCalledWith("2026-12-18");
  });

  it("disables future dates when disableFuture is enabled", () => {
    const today = new Date();
    const future = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1,
    );

    // Only assert inside the current month view when tomorrow is in the same month
    if (future.getMonth() === today.getMonth()) {
      renderWithTheme(<DatePicker label="Cutoff" disableFuture />);
      fireEvent.click(screen.getByRole("button", { name: /choose date/i }));

      const tomorrowCell = screen.getByRole("gridcell", {
        name: String(future.getDate()),
      });
      expect(tomorrowCell).toBeDisabled();
    }
  });

  it("clears the selected date when Clear button is clicked", () => {
    const onChange = vi.fn();
    renderWithTheme(
      <DatePicker label="Due Date" value="2026-12-15" onChange={onChange} />,
    );

    fireEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(onChange).toHaveBeenCalledWith("");
  });
});

describe("DateRangePicker", () => {
  it("selects a range across two clicks and orders start <= end", () => {
    const onChange = vi.fn();
    renderWithTheme(
      <DateRangePicker
        label="Period"
        defaultValue={{ start: "2026-12-01", end: "2026-12-05" }}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByLabelText("Open date range calendar"));
    fireEvent.click(screen.getAllByRole("button", { name: "2026-12-18" })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: "2026-12-12" })[0]);

    expect(onChange).toHaveBeenCalledWith({
      start: "2026-12-12",
      end: "2026-12-18",
    });
  });

  it("applies a quick range preset in one click", () => {
    const onChange = vi.fn();
    renderWithTheme(<DateRangePicker label="Period" onChange={onChange} />);

    fireEvent.click(screen.getByLabelText("Open date range calendar"));
    fireEvent.click(screen.getByRole("button", { name: "Today" }));

    const todayKey = toDateKey(new Date());
    expect(onChange).toHaveBeenCalledWith({ start: todayKey, end: todayKey });
  });
});
