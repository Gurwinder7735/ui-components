import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid } from "./Grid";
import { LineChart } from "./LineChart";

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8"];

const meta = {
  title: "Data Display/LineChart",
  component: LineChart,
  tags: ["autodocs"],
  args: {
    title: "Weekly Active Users vs Target",
    subtitle: "Hover anywhere to inspect weekly breakdown",
    categories: weeks,
    series: [
      { name: "Current Period", data: [1240, 1480, 1620, 1590, 1890, 2120, 2380, 2610], tone: "primary" },
      { name: "Previous Period", data: [980, 1120, 1190, 1340, 1410, 1560, 1690, 1820], tone: "neutral" },
    ],
    variant: "area",
    curve: "smooth",
    height: 280,
    showDots: false,
    showGrid: true,
    referenceLine: { value: 2000, label: "Goal (2,000)", tone: "success" },
  },
  argTypes: {
    variant: { control: "select", options: ["line", "area"] },
    curve: { control: "select", options: ["smooth", "linear"] },
  },
} satisfies Meta<typeof LineChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StackedAreaAndLinear: Story = {
  render: () => (
    <Grid columns={2} gap="md">
      <LineChart
        title="Traffic Sources (Stacked Area)"
        categories={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        variant="area"
        stacked
        series={[
          { name: "Direct", data: [420, 480, 510, 490, 530, 390, 360], tone: "primary" },
          { name: "Organic", data: [310, 360, 410, 440, 470, 320, 290], tone: "success" },
          { name: "Social", data: [140, 190, 175, 220, 250, 210, 180], tone: "secondary" },
        ]}
      />
      <LineChart
        title="API Latency p95 (ms)"
        categories={["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"]}
        variant="line"
        curve="linear"
        showDots
        valueFormatter={(v) => `${v}ms`}
        referenceLine={{ value: 200, label: "SLA 200ms", tone: "error" }}
        series={[
          { name: "US-East", data: [112, 98, 145, 182, 168, 129], tone: "info" },
          { name: "EU-West", data: [134, 121, 162, 214, 190, 148], tone: "warning" },
        ]}
      />
    </Grid>
  ),
};
