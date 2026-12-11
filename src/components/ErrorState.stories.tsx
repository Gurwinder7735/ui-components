import type { Meta, StoryObj } from "@storybook/react-vite";
import { ErrorState } from "./ErrorState";
import { Stack } from "./Stack";

const meta = {
  title: "Feedback & Overlays/ErrorState",
  component: ErrorState,
  tags: ["autodocs"],
  args: {
    variant: "server",
    errorCode: 503,
    title: "Catalog service unavailable",
    message:
      "We could not sync the latest jewelry inventory right now. Please retry in a moment.",
    technicalDetails:
      "FetchError: GET https://api.aurelia-atelier.com/v1/products failed with 503 Service Unavailable\nRequest-Id: req_9a8f12c4e",
    retryLabel: "Retry Request",
    onRetry: () => {},
    secondaryActionLabel: "Go to Overview",
    onSecondaryAction: () => {},
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["generic", "network", "server", "not-found", "forbidden"],
    },
  },
} satisfies Meta<typeof ErrorState>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Presets: Story = {
  render: () => (
    <Stack gap="md">
      <ErrorState variant="network" onRetry={() => {}} />
      <ErrorState variant="not-found" errorCode={404} />
      <ErrorState variant="forbidden" errorCode={403} />
    </Stack>
  ),
};
