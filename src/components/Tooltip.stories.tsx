import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { Tooltip } from "./Tooltip";

const meta = {
  title: "Feedback & Overlays/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  args: {
    content: "Saves your current theme settings",
    placement: "top",
    children: <Button variant="outlined">Hover me</Button>,
  },
  argTypes: {
    placement: { control: "select", options: ["top", "bottom", "left", "right"] },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
