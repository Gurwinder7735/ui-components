import type { Meta, StoryObj } from "@storybook/react-vite";
import { Progress } from "./Progress";
import { Stack } from "./Stack";

const meta = {
  title: "Feedback & Overlays/Progress",
  component: Progress,
  tags: ["autodocs"],
  args: {
    label: "Build Completion",
    value: 72,
    showValue: true,
    tone: "primary",
  },
  argTypes: {
    tone: { control: "select", options: ["primary", "success", "warning", "error"] },
  },
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <Stack gap="md">
      <Progress label="Uploading" value={45} tone="primary" />
      <Progress label="Completed" value={100} tone="success" />
      <Progress label="Quota Used" value={85} tone="warning" />
      <Progress label="Failed Checks" value={25} tone="error" />
    </Stack>
  ),
};
