import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProfileMenu } from "./ProfileMenu";

const meta = {
  title: "Navigation/ProfileMenu",
  component: ProfileMenu,
  tags: ["autodocs"],
  args: {
    name: "Elena Vance",
    email: "elena@aurelia-atelier.com",
    role: "Admin",
    status: "online",
    compact: false,
    items: [
      { label: "My Profile", description: "Account & security", onClick: () => {} },
      { label: "Store Settings", badge: "Pro", onClick: () => {} },
      { label: "Switch Theme", onClick: () => {} },
      { label: "Sign Out", tone: "danger", dividerBefore: true, onClick: () => {} },
    ],
  },
  argTypes: {
    status: { control: "select", options: ["online", "away", "busy", "offline"] },
  },
} satisfies Meta<typeof ProfileMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Compact: Story = {
  args: {
    compact: true,
  },
};
