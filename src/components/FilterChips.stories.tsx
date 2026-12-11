import type { Meta, StoryObj } from "@storybook/react-vite";
import { FilterChips } from "./FilterChips";

const meta = {
  title: "Inputs/FilterChips",
  component: FilterChips,
  tags: ["autodocs"],
  args: {
    multiple: true,
    defaultValue: ["ui", "react"],
    options: [
      { label: "UI Kit", value: "ui" },
      { label: "React", value: "react" },
      { label: "TypeScript", value: "ts" },
      { label: "Storybook", value: "storybook" },
    ],
  },
} satisfies Meta<typeof FilterChips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
