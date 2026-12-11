import type { Meta, StoryObj } from "@storybook/react-vite";
import { AvatarGroup } from "./AvatarGroup";

const meta = {
  title: "Data Display/AvatarGroup",
  component: AvatarGroup,
  tags: ["autodocs"],
  args: {
    max: 4,
    size: "md",
    avatars: [
      { name: "Alex Morgan" },
      { name: "Sam Patel" },
      { name: "Taylor Chen" },
      { name: "Jordan Lee" },
      { name: "Casey Kim" },
      { name: "Riley Brooks" },
    ],
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof AvatarGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
