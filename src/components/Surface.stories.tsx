import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "./Stack";
import { Surface } from "./Surface";
import { Text } from "./Text";

const meta = {
  title: "Layout/Surface",
  component: Surface,
  tags: ["autodocs"],
  args: {
    variant: "outlined",
    padding: "md",
    radius: "md",
    children: <Text variant="body">Content inside a themed surface panel.</Text>,
  },
  argTypes: {
    variant: { control: "select", options: ["flat", "outlined", "elevated"] },
    padding: { control: "select", options: ["none", "sm", "md", "lg"] },
    radius: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Surface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack gap="md">
      <Surface variant="flat"><Text>Flat Surface</Text></Surface>
      <Surface variant="outlined"><Text>Outlined Surface</Text></Surface>
      <Surface variant="elevated"><Text>Elevated Surface</Text></Surface>
    </Stack>
  ),
};
