import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Stack } from "./Stack";

const meta = {
  title: "Layout/Stack",
  component: Stack,
  tags: ["autodocs"],
  args: {
    direction: "row",
    gap: "md",
    align: "center",
    justify: "start",
    wrap: true,
    children: (
      <>
        <Badge label="Item 1" tone="primary" />
        <Badge label="Item 2" tone="info" />
        <Badge label="Item 3" tone="success" />
      </>
    ),
  },
  argTypes: {
    direction: { control: "select", options: ["row", "column"] },
    gap: { control: "select", options: ["xs", "sm", "md", "lg", "xl"] },
    align: { control: "select", options: ["start", "center", "end", "stretch"] },
    justify: { control: "select", options: ["start", "center", "end", "between"] },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Row: Story = {};

export const Column: Story = {
  args: {
    direction: "column",
    align: "start",
  },
};
