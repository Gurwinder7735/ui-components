import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Stack } from "./Stack";
import { Toast } from "./Toast";
import { useToast } from "./ToastProvider";

function ToastShowcase() {
  const toast = useToast();
  const [declarativeOpen, setDeclarativeOpen] = useState(false);

  return (
    <Stack gap="md">
      <Stack direction="row" gap="sm" wrap>
        <Button
          variant="primary"
          onClick={() =>
            toast.success("Product restocked (+15 units).", {
              title: "Inventory Updated",
            })
          }
        >
          Trigger Success Toast
        </Button>
        <Button
          variant="outlined"
          onClick={() =>
            toast.info("CSV export ready.", {
              actionLabel: "View",
              onAction: () => {},
            })
          }
        >
          Trigger Info Toast
        </Button>
        <Button
          variant="secondary"
          onClick={() => toast.warning("3 items are below reorder threshold.")}
        >
          Trigger Warning Toast
        </Button>
        <Button
          variant="danger"
          onClick={() =>
            toast.error("Unable to delete active SKU.", {
              title: "Action Blocked",
            })
          }
        >
          Trigger Error Toast
        </Button>
      </Stack>

      <div>
        <Button variant="ghost" onClick={() => setDeclarativeOpen(true)}>
          Open Controlled Toast
        </Button>
        <Toast
          open={declarativeOpen}
          title="Controlled Toast"
          message="Supports title, position, and action props."
          tone="info"
          onClose={() => setDeclarativeOpen(false)}
        />
      </div>
    </Stack>
  );
}

const meta = {
  title: "Feedback & Overlays/Toast",
  component: ToastShowcase,
  tags: ["autodocs"],
} satisfies Meta<typeof ToastShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {};
