import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmptyState } from "./EmptyState";

const meta = {
  title: "Data Display/EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  args: {
    icon: "shopping-bag",
    title: "No products yet",
    description:
      "Add your first hair accessory or jewelry SKU to start building your boutique catalog.",
    actionLabel: "+ Add Product",
    onAction: () => {},
    secondaryActionLabel: "Import CSV",
    onSecondaryAction: () => {},
    compact: false,
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
