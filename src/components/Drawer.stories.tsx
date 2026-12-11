import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Drawer } from "./Drawer";
import { Input } from "./Input";
import { Stack } from "./Stack";

const meta = {
  title: "Feedback & Overlays/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  args: {
    open: false,
    title: "Filter Results",
    anchor: "right",
    width: "md",
    onClose: () => {},
    children: <Input label="Keyword" placeholder="Filter..." />,
  },
  argTypes: {
    anchor: { control: "select", options: ["left", "right"] },
    width: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="outlined" onClick={() => setOpen(true)}>
          Open Drawer
        </Button>
        <Drawer
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          actions={
            <Stack direction="row" gap="sm">
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Reset
              </Button>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Apply
              </Button>
            </Stack>
          }
        >
          {args.children}
        </Drawer>
      </>
    );
  },
};
