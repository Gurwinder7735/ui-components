import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { SearchInput } from "./SearchInput";
import { Stack } from "./Stack";
import { Text } from "./Text";

const meta = {
  title: "Inputs/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  args: {
    placeholder: "Search users, projects, or tags...",
    disabled: false,
  },
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [query, setQuery] = useState("");
    return (
      <Stack gap="sm">
        <SearchInput {...args} value={query} onChange={setQuery} />
        <Text variant="caption" tone="muted">
          Current query: {query || "(empty)"}
        </Text>
      </Stack>
    );
  },
};
