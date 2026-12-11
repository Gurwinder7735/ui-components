import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tabs } from "./Tabs";
import { Text } from "./Text";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: {
    items: [
      {
        value: "overview",
        label: "Overview",
        content: <Text>General workspace summary and active theme settings.</Text>,
      },
      {
        value: "billing",
        label: "Billing",
        content: <Text>Manage plan tiers, payment methods, and invoices.</Text>,
      },
      {
        value: "members",
        label: "Members",
        content: <Text>Invite collaborators and configure access roles.</Text>,
      },
    ],
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
