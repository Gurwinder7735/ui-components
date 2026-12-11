import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconButton } from "./IconButton";
import { ClearIcon, SearchIcon, UploadIcon } from "./icons";
import { Stack } from "./Stack";

const meta = {
  title: "Inputs/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: {
    label: "Search",
    icon: <SearchIcon />,
    variant: "outlined",
    size: "md",
    disabled: false,
  },
  argTypes: {
    variant: { control: "select", options: ["ghost", "outlined", "primary", "danger"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap="sm" align="center">
      <IconButton label="Search" icon={<SearchIcon />} variant="ghost" />
      <IconButton label="Upload" icon={<UploadIcon />} variant="outlined" />
      <IconButton label="Confirm" icon={<SearchIcon />} variant="primary" />
      <IconButton label="Delete" icon={<ClearIcon />} variant="danger" />
    </Stack>
  ),
};
