import type { Meta, StoryObj } from "@storybook/react-vite";
import { BarChart } from "./BarChart";
import { Grid } from "./Grid";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const meta = {
  title: "Data Display/BarChart",
  component: BarChart,
  tags: ["autodocs"],
  args: {
    title: "Monthly Revenue vs Expenses",
    subtitle: "H1 fiscal performance (click legend items to toggle)",
    categories: months,
    series: [
      { name: "Revenue", data: [42000, 48500, 51200, 61000, 58400, 69500], tone: "primary" },
      { name: "Expenses", data: [28000, 29400, 31000, 33500, 32100, 35800], tone: "secondary" },
    ],
    layout: "vertical",
    stacked: false,
    height: 280,
    showGrid: true,
    showValues: false,
    valueFormatter: (v: number) => `$${(v / 1000).toFixed(1)}k`,
  },
  argTypes: {
    layout: { control: "select", options: ["vertical", "horizontal"] },
  },
} satisfies Meta<typeof BarChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StackedAndHorizontal: Story = {
  render: () => (
    <Grid columns={2} gap="md">
      <BarChart
        title="Signups by Channel (Stacked)"
        categories={["Q1", "Q2", "Q3", "Q4"]}
        stacked
        series={[
          { name: "Organic", data: [320, 410, 490, 580], tone: "primary" },
          { name: "Paid", data: [180, 220, 260, 290], tone: "info" },
          { name: "Referral", data: [90, 140, 175, 210], tone: "success" },
        ]}
      />
      <BarChart
        title="Top Regions"
        layout="horizontal"
        showValues
        categories={["North America", "Europe", "Asia Pacific", "Latin America"]}
        series={[{ name: "Active Users", data: [14200, 11800, 8900, 4300], tone: "primary" }]}
      />
    </Grid>
  ),
};
