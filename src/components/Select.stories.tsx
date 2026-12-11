import type { Meta, StoryObj } from "@storybook/react-vite";
import { Select } from "./Select";

const meta = {
  title: "Inputs/Select",
  component: Select,
  tags: ["autodocs"],
  args: {
    label: "Framework",
    placeholder: "Choose a framework",
    options: [
      { label: "Next.js", value: "nextjs" },
      { label: "Vite + React", value: "vite" },
      { label: "Remix", value: "remix" },
    ],
    helperText: "Select your target web framework.",
    disabled: false,
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithError: Story = {
  args: {
    error: "Framework selection is required.",
  },
};
