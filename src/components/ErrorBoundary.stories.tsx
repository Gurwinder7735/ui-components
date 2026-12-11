import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Card } from "./Card";
import { ErrorBoundary } from "./ErrorBoundary";
import { Stack } from "./Stack";
import { Text } from "./Text";

function BuggyWidget({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Simulated render crash: cannot read properties of undefined (reading 'sku')");
  }
  return (
    <Card
      title="Healthy Component"
      subtitle="Protected by ErrorBoundary"
      description="Click the button below to simulate an unexpected render error."
    />
  );
}

function ErrorBoundaryDemo() {
  const [crashed, setCrashed] = useState(false);

  return (
    <Stack gap="md">
      <Stack direction="row" gap="sm">
        <Button
          variant="danger"
          size="sm"
          onClick={() => setCrashed(true)}
          disabled={crashed}
        >
          Trigger Render Crash
        </Button>
        <Text variant="caption" tone="muted">
          The surrounding app stays intact while the boundary isolates the crash.
        </Text>
      </Stack>

      <ErrorBoundary onReset={() => setCrashed(false)}>
        <BuggyWidget shouldThrow={crashed} />
      </ErrorBoundary>
    </Stack>
  );
}

const meta = {
  title: "Feedback & Overlays/ErrorBoundary",
  component: ErrorBoundaryDemo,
  tags: ["autodocs"],
} satisfies Meta<typeof ErrorBoundaryDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
