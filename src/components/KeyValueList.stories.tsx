import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { KeyValueList } from "./KeyValueList";

const meta = {
  title: "Data Display/KeyValueList",
  component: KeyValueList,
  tags: ["autodocs"],
  args: {
    columns: 1,
    divided: true,
    items: [
      { label: "Organization", value: "Acme Labs" },
      { label: "Active Theme", value: "emerald" },
      { label: "Status", value: <Badge label="Production" tone="success" /> },
      { label: "Region", value: "ap-south-1" },
    ],
  },
  argTypes: {
    columns: { control: "select", options: [1, 2] },
  },
} satisfies Meta<typeof KeyValueList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TwoColumns: Story = {
  args: {
    columns: 2,
  },
};
