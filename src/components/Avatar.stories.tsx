import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar } from "./Avatar";
import { Stack } from "./Stack";

const meta = {
  title: "Data Display/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  args: {
    name: "Gurwinder Singh",
    size: "md",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => (
    <Stack direction="row" gap="md" align="center">
      <Avatar name="Alex Morgan" size="sm" />
      <Avatar name="Sam Patel" size="md" />
      <Avatar name="Taylor Chen" size="lg" />
    </Stack>
  ),
};
