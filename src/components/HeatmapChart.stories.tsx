import type { Meta, StoryObj } from "@storybook/react-vite";
import { HeatmapChart } from "./HeatmapChart";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["9am", "10am", "11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm"];

const activityValues = [
  [12, 18, 25, 22, 19, 28, 32, 24, 15],
  [14, 24, 34, 29, 25, 36, 41, 31, 18],
  [16, 28, 39, 33, 27, 42, 46, 35, 21],
  [15, 26, 37, 31, 24, 38, 44, 33, 19],
  [11, 20, 29, 26, 21, 30, 31, 22, 12],
  [4, 6, 9, 11, 10, 8, 7, 5, 3],
  [3, 5, 7, 8, 9, 7, 6, 4, 2],
];

const cells = days.flatMap((day, y) =>
  hours.map((hour, x) => ({
    x: hour,
    y: day,
    value: activityValues[y][x],
  })),
);

const meta = {
  title: "Data Display/HeatmapChart",
  component: HeatmapChart,
  tags: ["autodocs"],
  args: {
    title: "Weekly Support Volume",
    subtitle: "Tickets received by day of week and hour",
    xLabels: hours,
    yLabels: days,
    data: cells,
    tone: "primary",
    showValues: true,
    showLegend: true,
  },
  argTypes: {
    tone: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "error", "info"],
    },
  },
} satisfies Meta<typeof HeatmapChart>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
