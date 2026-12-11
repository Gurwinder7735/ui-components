import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { DropdownMenu } from "./DropdownMenu";

const meta = {
  title: "Navigation/DropdownMenu",
  component: DropdownMenu,
  tags: ["autodocs"],
  args: {
    trigger: <Button variant="outlined">Actions</Button>,
    items: [
      { label: "Edit project", onClick: () => {} },
      { label: "Duplicate", onClick: () => {} },
      { label: "Delete project", tone: "danger", onClick: () => {} },
    ],
  },
} satisfies Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
