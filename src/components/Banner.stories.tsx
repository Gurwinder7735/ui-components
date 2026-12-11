import type { Meta, StoryObj } from "@storybook/react-vite";
import { Banner } from "./Banner";

const meta = {
  title: "Feedback & Overlays/Banner",
  component: Banner,
  tags: ["autodocs"],
  args: {
    message: "New: 65 plug-and-play components are now available in Storybook.",
    tone: "primary",
    actionLabel: "Explore",
    onAction: () => {},
    onDismiss: () => {},
  },
  argTypes: {
    tone: { control: "select", options: ["primary", "info", "warning"] },
  },
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
