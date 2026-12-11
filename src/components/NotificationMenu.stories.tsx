import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { NotificationMenu, type NotificationItem } from "./NotificationMenu";

const initialItems: NotificationItem[] = [
  {
    id: "n1",
    title: "Low stock alert",
    message: "18k Vermeil Freshwater Hoops has only 9 units remaining.",
    timestamp: "5m ago",
    unread: true,
  },
  {
    id: "n2",
    title: "New VIP order",
    message: "Ananya Sharma placed order #AUR-8492 ($82.00).",
    timestamp: "22m ago",
    unread: true,
  },
  {
    id: "n3",
    title: "Restock completed",
    message: "Tortoiseshell French Barrette batch added to inventory.",
    timestamp: "2h ago",
    unread: false,
  },
];

function NotificationMenuDemo() {
  const [items, setItems] = useState(initialItems);

  return (
    <NotificationMenu
      items={items}
      onMarkAllRead={() =>
        setItems((prev) => prev.map((item) => ({ ...item, unread: false })))
      }
      onClear={() => setItems([])}
    />
  );
}

const meta = {
  title: "Navigation/NotificationMenu",
  component: NotificationMenuDemo,
  tags: ["autodocs"],
} satisfies Meta<typeof NotificationMenuDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
