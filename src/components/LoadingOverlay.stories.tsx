import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Card } from "./Card";
import { LoadingOverlay } from "./LoadingOverlay";
import { Stack } from "./Stack";
import { Text } from "./Text";

function LoadingOverlayDemo() {
  const [sectionLoading, setSectionLoading] = useState(true);
  const [fullScreenLoading, setFullScreenLoading] = useState(false);

  return (
    <Stack gap="lg">
      <Stack direction="row" gap="sm" wrap>
        <Button
          variant="outlined"
          size="sm"
          onClick={() => setSectionLoading((prev) => !prev)}
        >
          {sectionLoading ? "Hide Section Loader" : "Show Section Loader"}
        </Button>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            setFullScreenLoading(true);
            setTimeout(() => setFullScreenLoading(false), 1800);
          }}
        >
          Preview Full-Screen Loader (1.8s)
        </Button>
      </Stack>

      <LoadingOverlay
        loading={sectionLoading}
        label="Syncing Inventory..."
        description="Fetching latest SKU counts and prices."
      >
        <Card
          title="Boutique Catalog Summary"
          subtitle="Protected Area"
          description="This panel stays visible underneath a blurred backdrop while refreshing."
        >
          <Text variant="body-sm" tone="muted">
            8 active hair accessory and jewelry SKUs loaded.
          </Text>
        </Card>
      </LoadingOverlay>

      <LoadingOverlay
        fullScreen
        loading={fullScreenLoading}
        label="Publishing Catalog Update"
        description="Please wait while changes are saved."
      />
    </Stack>
  );
}

const meta = {
  title: "Feedback & Overlays/LoadingOverlay",
  component: LoadingOverlayDemo,
  tags: ["autodocs"],
} satisfies Meta<typeof LoadingOverlayDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
