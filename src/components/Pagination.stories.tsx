import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Pagination } from "./Pagination";

const meta = {
  title: "Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  args: {
    page: 2,
    totalPages: 8,
    size: "md",
    onChange: () => {},
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md"] },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [page, setPage] = useState(args.page);
    return (
      <Pagination
        page={page}
        totalPages={args.totalPages}
        size={args.size}
        onChange={setPage}
      />
    );
  },
};
