import type { Meta, StoryObj } from "@storybook/react-vite";
import { DateInput } from "./DateInput";

const meta = {
  title: "Inputs/DateInput",
  component: DateInput,
  tags: ["autodocs"],
  args: {
    label: "Launch Date",
    defaultValue: "2026-12-11",
    helperText: "Pick a target release date.",
    disabled: false,
  },
} satisfies Meta<typeof DateInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
