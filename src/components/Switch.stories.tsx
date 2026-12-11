import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "./Stack";
import { Switch } from "./Switch";

const meta = {
  title: "Inputs/Switch",
  component: Switch,
  tags: ["autodocs"],
  args: {
    label: "Enable email notifications",
    defaultChecked: true,
    disabled: false,
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap="xs">
      <Switch label="Off" defaultChecked={false} />
      <Switch label="On" defaultChecked />
      <Switch label="Disabled" disabled />
    </Stack>
  ),
};
