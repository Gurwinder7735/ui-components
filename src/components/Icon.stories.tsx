import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "./Card";
import { Grid } from "./Grid";
import { Icon, iconRegistry, type IconName } from "./Icon";
import { Stack } from "./Stack";
import { Text } from "./Text";

const allNames = Object.keys(iconRegistry) as IconName[];

const meta = {
  title: "Design System/Icons",
  component: Icon,
  tags: ["autodocs"],
  args: {
    name: "shopping-bag",
    size: "md",
    tone: "primary",
  },
  argTypes: {
    name: { control: "select", options: allNames },
    size: { control: "select", options: ["xs", "sm", "md", "lg"] },
    tone: {
      control: "select",
      options: [
        "inherit",
        "default",
        "muted",
        "primary",
        "secondary",
        "success",
        "warning",
        "error",
      ],
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {};

export const CuratedGallery: Story = {
  render: () => (
    <Grid columns={4} gap="sm">
      {allNames.map((name) => (
        <Card key={name} padding="sm">
          <Stack direction="row" gap="sm" align="center">
            <Icon name={name} size="md" tone="primary" />
            <Text variant="code">{name}</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  ),
};
