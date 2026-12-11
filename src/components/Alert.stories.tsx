import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";
import { Stack } from "./Stack";

const meta = {
  title: "Feedback & Overlays/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    title: "Update available",
    message: "A new version of the UI package is ready to sync via Yalc.",
    tone: "info",
  },
  argTypes: {
    tone: { control: "select", options: ["info", "success", "warning", "error"] },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllTones: Story = {
  render: () => (
    <Stack gap="sm">
      <Alert tone="info" title="Info" message="Theme presets are configured at the root." />
      <Alert tone="success" title="Success" message="Published package to local store." />
      <Alert tone="warning" title="Warning" message="Review breaking token changes." />
      <Alert tone="error" title="Error" message="Failed to load remote configuration." />
    </Stack>
  ),
};
