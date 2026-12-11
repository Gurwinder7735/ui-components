import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NumberInput } from "./NumberInput";

const meta = {
  title: "Inputs/NumberInput",
  component: NumberInput,
  tags: ["autodocs"],
  args: {
    label: "Quantity",
    min: 1,
    max: 100,
    step: 1,
    helperText: "Choose between 1 and 100.",
    disabled: false,
  },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [val, setVal] = useState<number | undefined>(5);
    return <NumberInput {...args} value={val} onChange={setVal} />;
  },
};
