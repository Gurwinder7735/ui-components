import type { Meta, StoryObj } from "@storybook/react-vite";
import { DonutChart } from "./DonutChart";
import { Grid } from "./Grid";

const revenueByPlan = [
  { label: "Enterprise", value: 64200, tone: "primary" as const },
  { label: "Pro", value: 38400, tone: "secondary" as const },
  { label: "Starter", value: 18900, tone: "success" as const },
  { label: "Add-ons", value: 6900, tone: "warning" as const },
];

const meta = {
  title: "Data Display/DonutChart",
  component: DonutChart,
  tags: ["autodocs"],
  args: {
    title: "Revenue by Plan",
    subtitle: "Hover slices or toggle legend items",
    data: revenueByPlan,
    variant: "donut",
    centerLabel: "Total MRR",
    valueFormatter: (v: number) => `$${(v / 1000).toFixed(1)}k`,
    showLegend: true,
    legendPosition: "right",
  },
  argTypes: {
    variant: { control: "select", options: ["donut", "pie"] },
    legendPosition: { control: "select", options: ["right", "bottom"] },
  },
} satisfies Meta<typeof DonutChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PieAndBottomLegend: Story = {
  render: () => (
    <Grid columns={2} gap="md">
      <DonutChart
        title="Device Share"
        variant="pie"
        legendPosition="bottom"
        data={[
          { label: "Desktop", value: 58, tone: "primary" },
          { label: "Mobile", value: 31, tone: "info" },
          { label: "Tablet", value: 11, tone: "warning" },
        ]}
        valueFormatter={(v) => `${v}%`}
      />
      <DonutChart
        title="Ticket Resolution"
        centerLabel="Resolved"
        centerValue="94.2%"
        legendPosition="bottom"
        data={[
          { label: "Automated", value: 412, tone: "success" },
          { label: "Agent", value: 289, tone: "primary" },
          { label: "Escalated", value: 43, tone: "error" },
        ]}
      />
    </Grid>
  ),
};
