import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DateRangePicker, type DateRangeValue } from "./DateRangePicker";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Form Inputs/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
  args: {
    label: "Reporting Period",
    placeholder: "Select date range",
    presets: true,
    calendars: 2,
    clearable: true,
    disableFuture: true,
  },
  argTypes: {
    calendars: { control: "select", options: [2, 1] },
    weekStartsOn: { control: "select", options: [1, 0] },
  },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ControlledWithPresets: Story = {
  render: () => {
    const [range, setRange] = useState<DateRangeValue>({
      start: "2026-12-12",
      end: "2026-12-18",
    });

    return (
      <Stack gap="sm" align="start">
        <DateRangePicker
          label="Analytics Window"
          value={range}
          onChange={setRange}
          helperText="Use presets or pick any two dates"
        />
        <Text variant="caption" tone="muted">
          Range: {range.start || "—"} to {range.end || "—"}
        </Text>
      </Stack>
    );
  },
};
