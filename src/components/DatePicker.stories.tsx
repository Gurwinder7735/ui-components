import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DatePicker } from "./DatePicker";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Form Inputs/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  args: {
    label: "Start Date",
    clearable: true,
    disableFuture: false,
    disablePast: false,
    format: "MMM D, YYYY",
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ControlledWithConstraints: Story = {
  render: () => {
    const [date, setDate] = useState("2026-12-18");
    return (
      <Stack gap="sm" align="start">
        <DatePicker
          label="Attendance Cutoff Date"
          value={date}
          onChange={setDate}
          disableFuture
          helperText="Future dates are disabled"
        />
        <Text variant="caption" tone="muted">
          Selected ISO value: {date || "none"}
        </Text>
      </Stack>
    );
  },
};
