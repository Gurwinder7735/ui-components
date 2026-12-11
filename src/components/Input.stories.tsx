import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Input } from "./Input";
import { Stack } from "./Stack";

const meta = {
  title: "Inputs/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    label: "Email address",
    type: "email",
    placeholder: "you@company.com",
    helperText: "We will never share your email.",
    required: false,
    disabled: false,
    fullWidth: true,
  },
  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "search", "url"],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValidation: Story = {
  render: () => {
    const [value, setValue] = useState("invalid-email");
    return (
      <Stack gap="md">
        <Input
          label="Email"
          type="email"
          value={value}
          onChange={setValue}
          error={value && !value.includes("@") ? "Please enter a valid email" : undefined}
        />
        <Input label="Disabled" defaultValue="Read-only value" disabled />
      </Stack>
    );
  },
};
