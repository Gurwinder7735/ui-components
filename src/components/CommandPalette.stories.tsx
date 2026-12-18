import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { CommandPalette, type CommandPaletteItem } from "./CommandPalette";
import { Stack } from "./Stack";
import { Text } from "./Text";

const items: CommandPaletteItem[] = [
  {
    id: "dashboard",
    label: "Go to Analytics Dashboard",
    description: "View revenue, MRR, and retention metrics",
    group: "Navigation",
    icon: "dashboard",
    shortcut: ["G", "D"],
    onSelect: () => {},
  },
  {
    id: "attendance",
    label: "Open Weekly Attendance",
    description: "Mark daily worker shifts and hours",
    group: "Navigation",
    icon: "calendar",
    shortcut: ["G", "A"],
    onSelect: () => {},
  },
  {
    id: "orders",
    label: "Browse Orders Table",
    description: "Search and export recent customer orders",
    group: "Navigation",
    icon: "orders",
    onSelect: () => {},
  },
  {
    id: "export-csv",
    label: "Export Report as CSV",
    description: "Download current dashboard dataset",
    group: "Actions",
    icon: "download",
    shortcut: ["⌘", "E"],
    onSelect: () => {},
  },
  {
    id: "invite",
    label: "Invite Team Member",
    description: "Send workspace invitation link",
    group: "Actions",
    icon: "users",
    onSelect: () => {},
  },
];

const meta = {
  title: "Navigation/CommandPalette",
  component: CommandPalette,
  tags: ["autodocs"],
  args: {
    items,
    showTrigger: true,
    enableHotkey: true,
    triggerLabel: "Quick jump or run command...",
  },
} satisfies Meta<typeof CommandPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [lastAction, setLastAction] = useState<string>("");
    const interactiveItems = args.items.map((item) => ({
      ...item,
      onSelect: () => setLastAction(item.label),
    }));

    return (
      <Stack gap="md" align="start">
        <CommandPalette {...args} items={interactiveItems} />
        <Text variant="caption" tone="muted">
          Press Cmd+K / Ctrl+K or click the search bar above.
          {lastAction ? ` Last selected: ${lastAction}` : ""}
        </Text>
      </Stack>
    );
  },
};
