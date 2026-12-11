import type { Meta, StoryObj } from "@storybook/react-vite";
import { Rating } from "./Rating";

const meta = {
  title: "Inputs/Rating",
  component: Rating,
  tags: ["autodocs"],
  args: {
    label: "Rate your experience",
    defaultValue: 4,
    max: 5,
    readOnly: false,
    size: "md",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Rating>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};

export const ReadOnly: Story = {
  args: {
    label: "Customer Score",
    value: 5,
    readOnly: true,
  },
};
