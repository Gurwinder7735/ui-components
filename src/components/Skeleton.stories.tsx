import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Feedback & Overlays/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  args: {
    variant: "card",
    count: 3,
    lines: 3,
    rows: 4,
    columns: 4,
    animated: true,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "text",
        "rect",
        "circle",
        "paragraph",
        "card",
        "table",
        "list",
        "stats",
        "profile",
      ],
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllPresets: Story = {
  render: () => (
    <Stack gap="lg">
      <Stack gap="xs">
        <Text variant="label">Stats Row Preset</Text>
        <Skeleton variant="stats" count={4} />
      </Stack>

      <Stack gap="xs">
        <Text variant="label">Table Preset</Text>
        <Skeleton variant="table" rows={4} columns={4} />
      </Stack>

      <Stack gap="xs">
        <Text variant="label">List Preset</Text>
        <Skeleton variant="list" count={3} />
      </Stack>

      <Stack gap="xs">
        <Text variant="label">Profile &amp; Paragraph Presets</Text>
        <Skeleton variant="profile" />
        <Skeleton variant="paragraph" lines={3} />
      </Stack>
    </Stack>
  ),
};
