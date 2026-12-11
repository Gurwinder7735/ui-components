import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Modal } from "./Modal";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Feedback & Overlays/Modal",
  component: Modal,
  tags: ["autodocs"],
  args: {
    open: false,
    title: "Create New Project",
    description: "Choose a theme preset and invite your team.",
    size: "sm",
    onClose: () => {},
    children: <Text variant="body-sm">Modal body content goes here.</Text>,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Open Modal
        </Button>
        <Modal
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          actions={
            <Stack direction="row" gap="sm">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Save
              </Button>
            </Stack>
          }
        >
          {args.children}
        </Modal>
      </>
    );
  },
};
