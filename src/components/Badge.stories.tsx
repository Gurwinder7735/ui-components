import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Stack } from "./Stack";

const meta = {
  title: "Data Display/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: {
    label: "Active",
    tone: "info",
    size: "sm",
    variant: "solid",
  },
  argTypes: {
    tone: {
      control: "select",
      options: ["neutral", "primary", "success", "warning", "error", "info"],
    },
    variant: {
      control: "select",
      options: ["solid", "soft", "outlined"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllTones: Story = {
  render: () => (
    <Stack direction="row" gap="sm" wrap>
      <Badge label="Neutral" tone="neutral" />
      <Badge label="Primary" tone="primary" />
      <Badge label="Success" tone="success" />
      <Badge label="Warning" tone="warning" />
      <Badge label="Error" tone="error" />
      <Badge label="Info" tone="info" />
    </Stack>
  ),
};
