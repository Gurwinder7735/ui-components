import type { Meta, StoryObj } from "@storybook/react-vite";
import { Divider } from "./Divider";
import { Text } from "./Text";

const meta = {
  title: "Layout/Divider",
  component: Divider,
  tags: ["autodocs"],
  args: {
    label: "Or continue with",
    spacing: "md",
  },
  argTypes: {
    spacing: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithLabel: Story = {
  render: (args) => (
    <div>
      <Text>Section above</Text>
      <Divider {...args} />
      <Text>Section below</Text>
    </div>
  ),
};

export const Plain: Story = {
  args: { label: undefined },
};
