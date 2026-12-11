import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Card } from "./Card";
import { Stack } from "./Stack";

const meta = {
  title: "Data Display/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    title: "Design System Card",
    subtitle: "Theme Preset Ready",
    description:
      "Uses minimal props so project code stays clean and easy for teams and AI agents.",
    elevated: false,
    padding: "md",
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <Stack direction="row" gap="sm" wrap>
        <Badge label="Ready" tone="success" />
        <Badge label="Themed" tone="primary" />
      </Stack>
    ),
    actions: (
      <Stack direction="row" gap="sm">
        <Button variant="primary" size="sm">
          Continue
        </Button>
        <Button variant="ghost" size="sm">
          Details
        </Button>
      </Stack>
    ),
  },
};

export const Elevated: Story = {
  args: {
    elevated: true,
    actions: (
      <Button variant="outlined" size="sm">
        Inspect
      </Button>
    ),
  },
};
