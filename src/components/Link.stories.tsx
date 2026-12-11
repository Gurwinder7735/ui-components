import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";
import { Stack } from "./Stack";

const meta = {
  title: "Typography/Link",
  component: Link,
  tags: ["autodocs"],
  args: {
    href: "#docs",
    children: "Read documentation",
    external: false,
    underline: "hover",
  },
  argTypes: {
    underline: { control: "select", options: ["none", "hover", "always"] },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap="md">
      <Link href="#internal">Internal Link</Link>
      <Link href="https://example.com" external underline="always">
        External Link
      </Link>
    </Stack>
  ),
};
