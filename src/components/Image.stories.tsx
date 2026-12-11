import type { Meta, StoryObj } from "@storybook/react-vite";
import { Image } from "./Image";

const sampleSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#0EA5E9"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/><text x="50%" y="50%" fill="#ffffff" font-family="sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">16:9 Media Frame</text></svg>`,
  );

const meta = {
  title: "Data Display/Image",
  component: Image,
  tags: ["autodocs"],
  args: {
    src: sampleSvg,
    alt: "Sample media banner",
    aspectRatio: "16/9",
    fit: "cover",
    radius: "md",
    caption: "Responsive 16:9 image with theme border radius.",
  },
  argTypes: {
    aspectRatio: { control: "select", options: ["auto", "16/9", "4/3", "1/1"] },
    fit: { control: "select", options: ["cover", "contain"] },
    radius: { control: "select", options: ["none", "sm", "md", "lg", "circle"] },
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
