import type { Meta, StoryObj } from "@storybook/react-vite";
import { MultiSelect } from "./MultiSelect";

const meta = {
  title: "Inputs/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  args: {
    label: "Permissions",
    placeholder: "Choose permissions",
    defaultValue: ["read", "write"],
    options: [
      { label: "Read", value: "read" },
      { label: "Write", value: "write" },
      { label: "Deploy", value: "deploy" },
      { label: "Admin", value: "admin" },
    ],
    helperText: "Select one or more roles.",
    disabled: false,
  },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EmptyWithPlaceholder: Story = {
  args: {
    defaultValue: [],
  },
};
