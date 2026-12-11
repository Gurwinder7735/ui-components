import type { Meta, StoryObj } from "@storybook/react-vite";
import { Slider } from "./Slider";

const meta = {
  title: "Inputs/Slider",
  component: Slider,
  tags: ["autodocs"],
  args: {
    label: "Storage Limit (GB)",
    defaultValue: 60,
    min: 0,
    max: 100,
    step: 5,
    showValue: true,
    disabled: false,
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
