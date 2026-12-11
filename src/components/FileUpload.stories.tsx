import type { Meta, StoryObj } from "@storybook/react-vite";
import { FileUpload } from "./FileUpload";

const meta = {
  title: "Inputs/FileUpload",
  component: FileUpload,
  tags: ["autodocs"],
  args: {
    label: "Click to upload documents",
    helperText: "PNG, JPG, or PDF up to 10MB",
    multiple: true,
    disabled: false,
  },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
