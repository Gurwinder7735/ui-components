import type { Meta, StoryObj } from "@storybook/react-vite";
import { RadioGroup } from "./RadioGroup";

const meta = {
  title: "Inputs/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  args: {
    label: "Billing Cycle",
    defaultValue: "monthly",
    direction: "column",
    options: [
      {
        label: "Monthly",
        value: "monthly",
        description: "Pay month-to-month, cancel anytime.",
      },
      {
        label: "Annual",
        value: "annual",
        description: "Save 20% with yearly billing.",
      },
    ],
    disabled: false,
  },
  argTypes: {
    direction: { control: "select", options: ["row", "column"] },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
