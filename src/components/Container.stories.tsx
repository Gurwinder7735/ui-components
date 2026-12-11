import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";
import { Container } from "./Container";

const meta = {
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],
  args: {
    maxWidth: "md",
    padding: "md",
    children: (
      <Card
        title="Contained Content"
        description="Centered container with configurable maxWidth and vertical padding."
      />
    ),
  },
  argTypes: {
    maxWidth: { control: "select", options: ["sm", "md", "lg", "xl"] },
    padding: { control: "select", options: ["none", "sm", "md", "lg"] },
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
