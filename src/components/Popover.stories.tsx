import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Popover } from "./Popover";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Feedback & Overlays/Popover",
  component: Popover,
  tags: ["autodocs"],
  args: {
    placement: "bottom-start",
    trigger: <Button variant="outlined">Open Popover</Button>,
    children: (
      <Stack gap="xs">
        <Text variant="body-strong">Quick Settings</Text>
        <Text variant="body-sm" tone="muted">
          Popovers render floating rich content anchored to any trigger.
        </Text>
      </Stack>
    ),
  },
  argTypes: {
    placement: {
      control: "select",
      options: ["bottom-start", "bottom", "bottom-end", "top"],
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
