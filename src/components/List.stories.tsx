import type { Meta, StoryObj } from "@storybook/react-vite";
import { List } from "./List";

const meta = {
  title: "Data Display/List",
  component: List,
  tags: ["autodocs"],
  args: {
    divided: true,
    items: [
      {
        id: "1",
        avatarName: "Alex Morgan",
        title: "Alex Morgan",
        subtitle: "Pushed v0.2.0 to @workspace/ui-components",
        meta: "2m ago",
      },
      {
        id: "2",
        avatarName: "Sam Patel",
        title: "Sam Patel",
        subtitle: "Updated emerald theme preset tokens",
        meta: "1h ago",
      },
      {
        id: "3",
        avatarName: "Taylor Chen",
        title: "Taylor Chen",
        subtitle: "Published Storybook static build",
        meta: "3h ago",
      },
    ],
  },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
