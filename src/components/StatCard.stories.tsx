import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid } from "./Grid";
import { StatCard } from "./StatCard";
import { Text } from "./Text";

const meta = {
  title: "Data Display/StatCard",
  component: StatCard,
  tags: ["autodocs"],
  args: {
    label: "Monthly Active Users",
    value: "24,810",
    change: "+12.4%",
    changeTone: "positive",
    helperText: "Compared to last 30 days",
  },
  argTypes: {
    changeTone: { control: "select", options: ["positive", "negative", "neutral"] },
    sparklineVariant: { control: "select", options: ["area", "line", "bar"] },
  },
} satisfies Meta<typeof StatCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DashboardRow: Story = {
  render: () => (
    <Grid columns={3} gap="md">
      <StatCard label="Revenue" value="$48,200" change="+18%" changeTone="positive" />
      <StatCard label="Churn Rate" value="1.8%" change="-0.4%" changeTone="positive" />
      <StatCard label="Open Tickets" value={14} change="+3" changeTone="negative" />
    </Grid>
  ),
};

export const RichWithSparklinesAndTargets: Story = {
  render: () => (
    <Grid columns={3} gap="md">
      <StatCard
        label="Monthly Recurring Revenue"
        value="$84,920"
        change="+14.2%"
        changeTone="positive"
        icon="cart"
        sparkline={[62, 66, 65, 71, 74, 79, 85]}
        sparklineLabels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        helperText="7-day rolling revenue"
      />
      <StatCard
        label="Error Rate"
        value="0.42%"
        change="+0.12%"
        changeTone="negative"
        icon="warning"
        sparkline={[18, 22, 19, 25, 31, 29, 42]}
        sparklineVariant="bar"
        helperText="Last 7 hours"
      />
      <StatCard
        label="Quarterly Quota"
        value="$142k"
        change="79% achieved"
        changeTone="positive"
        icon="chart"
        progress={79}
        progressLabel="Target: $180k"
        footer={
          <Text variant="caption" tone="muted">
            18 days remaining in Q4
          </Text>
        }
      />
    </Grid>
  ),
};
