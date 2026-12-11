import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "./Icon";
import { Sidebar, type SidebarSection } from "./Sidebar";
import { Stack } from "./Stack";
import { Text } from "./Text";

const demoSections: SidebarSection[] = [
  {
    title: "Storefront",
    items: [
      { label: "Overview", href: "#overview", icon: "dashboard", active: true },
      {
        label: "Catalog",
        icon: "inventory",
        badge: "8",
        defaultOpen: true,
        children: [
          { label: "All Products", href: "#all", active: false },
          { label: "Hair Clips", href: "#clips", badge: "4" },
          { label: "Fine Jewelry", href: "#jewelry", badge: "4" },
        ],
      },
      { label: "Orders", href: "#orders", icon: "orders", badge: "5", badgeTone: "warning" },
      { label: "Customers", href: "#customers", icon: "users" },
    ],
  },
  {
    title: "Growth & Config",
    items: [
      { label: "Promotions", href: "#promos", icon: "offer" },
      { label: "Store & Theme", href: "#settings", icon: "settings" },
    ],
  },
];

const meta = {
  title: "Navigation/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  args: {
    variant: "default",
    activeVariant: "soft",
    width: "md",
    bordered: true,
    collapsible: true,
    defaultCollapsed: false,
    header: <Text variant="h4">Aurelia Admin</Text>,
    collapsedHeader: <Icon name="sparkle" tone="primary" size="md" />,
    footer: (
      <Text variant="caption" tone="muted">
        v0.1.0 · Store Console
      </Text>
    ),
    sections: demoSections,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "compact", "floating", "tinted"],
    },
    activeVariant: {
      control: "select",
      options: ["soft", "pill", "bar", "subtle"],
    },
    width: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FloatingWithBar: Story = {
  args: {
    variant: "floating",
    activeVariant: "bar",
  },
};

export const TintedCollapsed: Story = {
  args: {
    variant: "tinted",
    defaultCollapsed: true,
  },
};

export const CompactSubtle: Story = {
  args: {
    variant: "compact",
    activeVariant: "subtle",
    width: "sm",
  },
};

export const AllVariants: Story = {
  render: () => (
    <Stack direction="row" gap="md" wrap align="start">
      <Sidebar
        variant="default"
        activeVariant="pill"
        width="sm"
        collapsible
        header={<Text variant="body-strong">Default</Text>}
        sections={demoSections}
      />
      <Sidebar
        variant="floating"
        activeVariant="bar"
        width="sm"
        collapsible
        header={<Text variant="body-strong">Floating</Text>}
        sections={demoSections}
      />
      <Sidebar
        variant="tinted"
        activeVariant="subtle"
        width="sm"
        collapsible
        header={<Text variant="body-strong">Tinted</Text>}
        sections={demoSections}
      />
    </Stack>
  ),
};
