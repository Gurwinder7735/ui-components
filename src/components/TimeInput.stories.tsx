import type { Meta, StoryObj } from "@storybook/react-vite";
import { TimeInput } from "./TimeInput";

const meta = {
  title: "Inputs/TimeInput",
  component: TimeInput,
  tags: ["autodocs"],
  args: {
    label: "Meeting Time",
    defaultValue: "09:30",
    helperText: "Local workspace time.",
    disabled: false,
  },
} satisfies Meta<typeof TimeInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
