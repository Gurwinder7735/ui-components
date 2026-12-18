import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid } from "./Grid";
import { MetricBreakdown } from "./MetricBreakdown";

const meta = {
  title: "Data Display/MetricBreakdown",
  component: MetricBreakdown,
  tags: ["autodocs"],
  args: {
    title: "Acquisition Channels",
    subtitle: "Last 30 days attributed sessions",
    totalValue: "148,920",
    totalLabel: "total sessions",
    variant: "both",
    showPercentage: true,
    items: [
      { label: "Organic Search", value: 64200, change: "+14.2%", changeTone: "positive", tone: "primary" },
      { label: "Direct Traffic", value: 41800, change: "+4.8%", changeTone: "positive", tone: "secondary" },
      { label: "Paid Social", value: 26400, change: "-3.1%", changeTone: "negative", tone: "warning" },
      { label: "Referral Links", value: 16520, change: "+9.4%", changeTone: "positive", tone: "success" },
    ],
  },
  argTypes: {
    variant: { control: "select", options: ["both", "stacked-bar", "rows"] },
  },
} satisfies Meta<typeof MetricBreakdown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StorageAndFunnel: Story = {
  render: () => (
    <Grid columns={2} gap="md">
      <MetricBreakdown
        title="Cloud Storage Usage"
        totalValue="74.6 GB"
        totalLabel="of 100 GB"
        valueFormatter={(v) => `${v} GB`}
        items={[
          { label: "Media Assets", value: 38.4, tone: "primary" },
          { label: "Database Backups", value: 22.1, tone: "info" },
          { label: "Build Artifacts", value: 9.6, tone: "warning" },
          { label: "Logs & Traces", value: 4.5, tone: "neutral" },
        ]}
      />
      <MetricBreakdown
        title="Checkout Funnel"
        variant="rows"
        showPercentage={false}
        items={[
          { label: "Product Viewed", value: 12400, tone: "primary" },
          { label: "Added to Cart", value: 5280, change: "42.6%", changeTone: "neutral", tone: "info" },
          { label: "Started Checkout", value: 2940, change: "55.7%", changeTone: "neutral", tone: "secondary" },
          { label: "Completed Purchase", value: 1860, change: "63.3%", changeTone: "positive", tone: "success" },
        ]}
      />
    </Grid>
  ),
};
