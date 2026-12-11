import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";
import { FormSection } from "./FormSection";
import { Grid } from "./Grid";
import { Input } from "./Input";
import { Select } from "./Select";
import { Stack } from "./Stack";

const meta = {
  title: "Inputs/FormSection",
  component: FormSection,
  tags: ["autodocs"],
  args: {
    title: "Profile Settings",
    description: "Manage your public display name and workspace preferences.",
    children: (
      <Grid columns={2} gap="md">
        <Input label="Display Name" defaultValue="Gurwinder Singh" />
        <Select
          label="Default Theme"
          defaultValue="ocean"
          options={[
            { label: "Ocean", value: "ocean" },
            { label: "Emerald", value: "emerald" },
            { label: "Sunset", value: "sunset" },
          ]}
        />
      </Grid>
    ),
    actions: (
      <Stack direction="row" gap="sm">
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary">Save Changes</Button>
      </Stack>
    ),
  },
} satisfies Meta<typeof FormSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
