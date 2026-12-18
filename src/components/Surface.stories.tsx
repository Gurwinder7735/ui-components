import Box from "@mui/material/Box";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeProvider } from "../theme";
import { Button } from "./Button";
import { Card } from "./Card";
import { Grid } from "./Grid";
import { Input } from "./Input";
import { Progress } from "./Progress";
import { SegmentedControl } from "./SegmentedControl";
import { Slider } from "./Slider";
import { Stack } from "./Stack";
import { StatCard } from "./StatCard";
import { Surface } from "./Surface";
import { Switch } from "./Switch";
import { Tabs } from "./Tabs";
import { Text } from "./Text";

const meta = {
  title: "Layout/Surface",
  component: Surface,
  tags: ["autodocs"],
  args: {
    variant: "outlined",
    padding: "md",
    radius: "md",
    children: <Text variant="body">Content inside a themed surface panel.</Text>,
  },
  argTypes: {
    variant: { control: "select", options: ["flat", "outlined", "elevated"] },
    padding: { control: "select", options: ["none", "sm", "md", "lg"] },
    radius: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Surface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Stack gap="md">
      <Surface variant="flat"><Text>Flat Surface</Text></Surface>
      <Surface variant="outlined"><Text>Outlined Surface</Text></Surface>
      <Surface variant="elevated"><Text>Elevated Surface</Text></Surface>
    </Stack>
  ),
};

export const NeumorphicSoftUI: Story = {
  render: () => (
    <ThemeProvider themeName="ocean" mode="light" surfaceStyle="neumorphic">
      <Box sx={{ p: 3, borderRadius: 3, bgcolor: "background.default" }}>
        <Stack gap="lg">
          <Grid columns={3} gap="md">
            <StatCard
              label="Active Users"
              value="18,420"
              change="+12.4%"
              changeTone="positive"
              sparkline={[12, 16, 15, 22, 24, 29, 34]}
            />
            <StatCard
              label="Server Load"
              value="42%"
              change="Optimal"
              changeTone="neutral"
              progress={42}
              progressLabel="CPU Capacity"
            />
            <Surface variant="elevated" padding="md">
              <Stack gap="sm">
                <Text variant="body-strong">Quick Controls</Text>
                <Switch label="Auto-Sync" defaultChecked />
                <Slider label="Threshold" defaultValue={65} />
              </Stack>
            </Surface>
          </Grid>

          <Card
            title="Neumorphic Controls"
            subtitle="Soft UI Theme Mode"
            description="Activate globally via <ThemeProvider surfaceStyle='neumorphic'>"
            actions={
              <Stack direction="row" gap="sm">
                <Button variant="outlined">Cancel</Button>
                <Button variant="primary">Save Settings</Button>
              </Stack>
            }
          >
            <Stack gap="md">
              <Tabs
                items={[
                  { value: "general", label: "General", content: <Input label="Workspace Name" defaultValue="Acme Studio" /> },
                  { value: "billing", label: "Billing", content: <Progress label="Quota" value={74} /> },
                ]}
              />
              <SegmentedControl
                options={[
                  { label: "Day", value: "day" },
                  { label: "Week", value: "week" },
                  { label: "Month", value: "month" },
                ]}
              />
            </Stack>
          </Card>
        </Stack>
      </Box>
    </ThemeProvider>
  ),
};
