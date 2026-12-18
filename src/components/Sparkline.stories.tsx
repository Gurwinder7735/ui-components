import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid } from "./Grid";
import { Sparkline } from "./Sparkline";
import { Stack } from "./Stack";
import { Text } from "./Text";

const weeklySeries = [18, 24, 21, 32, 29, 41, 48];
const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const meta = {
  title: "Data Display/Sparkline",
  component: Sparkline,
  tags: ["autodocs"],
  args: {
    data: weeklySeries,
    labels: weekLabels,
    variant: "area",
    curve: "smooth",
    tone: "primary",
    height: 48,
    width: 220,
    showEndDot: true,
    showMinMax: false,
    interactive: true,
  },
  argTypes: {
    variant: { control: "select", options: ["line", "area", "bar"] },
    curve: { control: "select", options: ["smooth", "linear"] },
    tone: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "error", "info", "neutral"],
    },
  },
} satisfies Meta<typeof Sparkline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Grid columns={3} gap="md">
      <Stack gap="xs">
        <Text variant="label" tone="muted">
          Area (Smooth)
        </Text>
        <Sparkline data={weeklySeries} labels={weekLabels} variant="area" tone="primary" />
      </Stack>
      <Stack gap="xs">
        <Text variant="label" tone="muted">
          Line (Min / Max)
        </Text>
        <Sparkline
          data={[42, 30, 56, 22, 48, 61, 53]}
          variant="line"
          tone="success"
          showMinMax
        />
      </Stack>
      <Stack gap="xs">
        <Text variant="label" tone="muted">
          Bar Sparkline
        </Text>
        <Sparkline
          data={[12, 19, 15, 28, 22, 35, 31]}
          labels={weekLabels}
          variant="bar"
          tone="warning"
        />
      </Stack>
    </Grid>
  ),
};
