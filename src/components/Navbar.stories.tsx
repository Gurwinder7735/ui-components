import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Navbar } from "./Navbar";

const meta = {
  title: "Navigation/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  args: {
    brand: "Acme Studio",
    sticky: false,
    links: [
      { label: "Home", href: "#home", active: true },
      { label: "Features", href: "#features" },
      { label: "Pricing", href: "#pricing" },
    ],
    actions: (
      <Button variant="primary" size="sm">
        Get Started
      </Button>
    ),
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
