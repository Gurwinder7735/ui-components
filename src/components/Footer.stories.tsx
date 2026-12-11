import type { Meta, StoryObj } from "@storybook/react-vite";
import { Footer } from "./Footer";

const meta = {
  title: "Navigation/Footer",
  component: Footer,
  tags: ["autodocs"],
  args: {
    brand: "Acme Studio",
    description: "Reusable UI kit designed for clean multi-project websites.",
    columns: [
      {
        title: "Product",
        links: [
          { label: "Overview", href: "#overview" },
          { label: "Components", href: "#components" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "Storybook", href: "#storybook" },
          { label: "Changelog", href: "#changelog" },
        ],
      },
    ],
    copyright: "© 2026 Acme Studio. All rights reserved.",
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
