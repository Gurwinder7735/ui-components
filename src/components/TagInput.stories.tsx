import type { Meta, StoryObj } from "@storybook/react-vite";
import { TagInput } from "./TagInput";

const meta = {
  title: "Inputs/TagInput",
  component: TagInput,
  tags: ["autodocs"],
  args: {
    label: "Collection Tags",
    defaultValue: ["bridal", "18k-gold", "best-seller"],
    placeholder: "Add tag and press Enter...",
    helperText: "Press Enter or comma to add a tag.",
    maxTags: 8,
    disabled: false,
  },
} satisfies Meta<typeof TagInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
