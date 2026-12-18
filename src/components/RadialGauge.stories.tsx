import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid } from "./Grid";
import { RadialGauge } from "./RadialGauge";

const meta = {
  title: "Data Display/RadialGauge",
  component: RadialGauge,
  tags: ["autodocs"],
  args: {
    value: 84,
    min: 0,
    max: 100,
    label: "System Health",
    subtitle: "99.94% uptime last 30 days",
    variant: "semi",
    size: "md",
    tone: "auto",
    showMinMax: true,
    framed: true,
  },
  argTypes: {
    variant: { control: "select", options: ["semi", "ring"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    tone: {
      control: "select",
      options: ["auto", "primary", "secondary", "success", "warning", "error", "info"],
    },
  },
} satisfies Meta<typeof RadialGauge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ThresholdsAndRing: Story = {
  render: () => (
    <Grid columns={3} gap="md">
      <RadialGauge
        label="SLO Compliance"
        value={92}
        variant="ring"
        tone="auto"
        framed
      />
      <RadialGauge
        label="CPU Utilization"
        value={64}
        variant="semi"
        tone="auto"
        showMinMax
        framed
      />
      <RadialGauge
        label="Budget Remaining"
        value={24}
        variant="ring"
        tone="auto"
        framed
      />
    </Grid>
  ),
};
