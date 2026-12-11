import type { Meta, StoryObj } from "@storybook/react-vite";
import { Heading } from "./Heading";
import { Stack } from "./Stack";

const meta = {
  title: "Typography/Heading",
  component: Heading,
  tags: ["autodocs"],
  args: {
    children: "Design System Heading",
    variant: "h2",
    tone: "default",
    align: "left",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["display-lg", "display-md", "h1", "h2", "h3", "h4"],
    },
    tone: { control: "select", options: ["default", "muted", "primary"] },
    align: { control: "select", options: ["left", "center", "right"] },
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AllVariants: Story = {
  render: () => (
    <Stack gap="md">
      <Heading variant="display-lg">Display Large — Hero Headline</Heading>
      <Heading variant="display-md">Display Medium — Feature Headline</Heading>
      <Heading variant="h1">H1 — Page Title</Heading>
      <Heading variant="h2">H2 — Section Heading</Heading>
      <Heading variant="h3">H3 — Subsection Heading</Heading>
      <Heading variant="h4">H4 — Card or Group Heading</Heading>
    </Stack>
  ),
};
