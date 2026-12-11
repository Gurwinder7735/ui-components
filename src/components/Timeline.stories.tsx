import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline } from "./Timeline";

const meta = {
  title: "Data Display/Timeline",
  component: Timeline,
  tags: ["autodocs"],
  args: {
    items: [
      {
        id: "1",
        title: "Package created",
        description: "Initialized @workspace/ui-components with Vite and Turborepo.",
        timestamp: "14:25",
        tone: "success",
      },
      {
        id: "2",
        title: "Theme presets added",
        description: "Configured ocean, emerald, sunset, violet, and slate presets.",
        timestamp: "14:50",
        tone: "primary",
      },
      {
        id: "3",
        title: "Published to Yalc",
        description: "Ready for consumption across external repositories.",
        timestamp: "15:10",
        tone: "info" as never,
      },
    ],
  },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      {
        id: "1",
        title: "Package created",
        description: "Initialized @workspace/ui-components with Vite and Turborepo.",
        timestamp: "14:25",
        tone: "success",
      },
      {
        id: "2",
        title: "Theme presets added",
        description: "Configured ocean, emerald, sunset, violet, and slate presets.",
        timestamp: "14:50",
        tone: "primary",
      },
      {
        id: "3",
        title: "Pending review",
        description: "Awaiting final design QA sign-off.",
        timestamp: "15:10",
        tone: "warning",
      },
    ],
  },
};
