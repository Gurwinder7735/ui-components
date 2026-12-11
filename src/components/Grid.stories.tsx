import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";
import { Grid } from "./Grid";

const meta = {
  title: "Layout/Grid",
  component: Grid,
  tags: ["autodocs"],
  args: {
    columns: 3,
    gap: "md",
    children: (
      <>
        <Card title="Column 1" description="Responsive grid item" />
        <Card title="Column 2" description="Responsive grid item" />
        <Card title="Column 3" description="Responsive grid item" />
      </>
    ),
  },
  argTypes: {
    columns: { control: "select", options: [1, 2, 3, 4] },
    gap: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeColumns: Story = {};
