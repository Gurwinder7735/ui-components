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

export const GlassmorphicFrostedUI: Story = {
  render: () => (
    <ThemeProvider themeName="violet" mode="light" surfaceStyle="glass" enableCssBaseline>
      <Box sx={{ p: 3, borderRadius: 3 }}>
        <Stack gap="lg">
          <Grid columns={3} gap="md">
            <StatCard
              label="Monthly Revenue"
              value="$94,200"
              change="+18.6%"
              changeTone="positive"
              sparkline={[42, 51, 49, 64, 72, 83, 94]}
            />
            <StatCard
              label="API Availability"
              value="99.98%"
              change="All green"
              changeTone="positive"
              progress={99}
              progressLabel="Uptime Target"
            />
            <Surface variant="elevated" padding="md">
              <Stack gap="sm">
                <Text variant="body-strong">Frosted Controls</Text>
                <Switch label="Live Telemetry" defaultChecked />
                <Slider label="Sampling Rate" defaultValue={80} />
              </Stack>
            </Surface>
          </Grid>

          <Card
            title="Glassmorphic Controls"
            subtitle="Frosted Glass Theme Mode"
            description="Activate globally via <ThemeProvider surfaceStyle='glass' enableCssBaseline>"
            actions={
              <Stack direction="row" gap="sm">
                <Button variant="outlined">Cancel</Button>
                <Button variant="primary">Apply Changes</Button>
              </Stack>
            }
          >
            <Stack gap="md">
              <Tabs
                items={[
                  { value: "general", label: "Overview", content: <Input label="Environment" defaultValue="Production" /> },
                  { value: "quota", label: "Limits", content: <Progress label="Bandwidth" value={62} /> },
                ]}
              />
              <SegmentedControl
                options={[
                  { label: "Realtime", value: "realtime" },
                  { label: "Hourly", value: "hourly" },
                  { label: "Daily", value: "daily" },
                ]}
              />
            </Stack>
          </Card>
        </Stack>
      </Box>
    </ThemeProvider>
  ),
};

export const LiquidGlassOpticalUI: Story = {
  render: () => (
    <ThemeProvider themeName="ocean" mode="dark" surfaceStyle="liquid-glass" enableCssBaseline>
      <Box sx={{ p: 3, borderRadius: 4 }}>
        <Stack gap="lg">
          <Grid columns={3} gap="md">
            <StatCard
              label="Active Sessions"
              value="42,910"
              change="+24.1%"
              changeTone="positive"
              sparkline={[22, 27, 29, 34, 38, 41, 43]}
            />
            <StatCard
              label="Inference Latency"
              value="38ms"
              change="-12ms"
              changeTone="positive"
              progress={88}
              progressLabel="p95 Budget"
            />
            <Surface variant="elevated" padding="md">
              <Stack gap="sm">
                <Text variant="body-strong">Optical Lens Controls</Text>
                <Switch label="Spatial Depth" defaultChecked />
                <Slider label="Refraction" defaultValue={75} />
              </Stack>
            </Surface>
          </Grid>

          <Card
            title="Liquid Glass Surface"
            subtitle="iOS / macOS Inspired Optical Glass"
            description="Activate globally via <ThemeProvider surfaceStyle='liquid-glass' enableCssBaseline>"
            actions={
              <Stack direction="row" gap="sm">
                <Button variant="outlined">Dismiss</Button>
                <Button variant="primary">Launch</Button>
              </Stack>
            }
          >
            <Stack gap="md">
              <Tabs
                items={[
                  { value: "overview", label: "Overview", content: <Input label="Cluster" defaultValue="Edge-Global" /> },
                  { value: "metrics", label: "Metrics", content: <Progress label="Throughput" value={84} /> },
                ]}
              />
              <SegmentedControl
                options={[
                  { label: "Live", value: "live" },
                  { label: "1H", value: "1h" },
                  { label: "24H", value: "24h" },
                ]}
              />
            </Stack>
          </Card>
        </Stack>
      </Box>
    </ThemeProvider>
  ),
};

export const ClaymorphicPlayfulUI: Story = {
  render: () => (
    <ThemeProvider themeName="sunset" mode="light" surfaceStyle="clay" enableCssBaseline>
      <Box sx={{ p: 3, borderRadius: 4 }}>
        <Stack gap="lg">
          <Grid columns={3} gap="md">
            <StatCard
              label="Weekly Streak"
              value="14 Days"
              change="+3 days"
              changeTone="positive"
              sparkline={[3, 4, 6, 8, 10, 12, 14]}
            />
            <StatCard
              label="Course Progress"
              value="82%"
              change="Level 7"
              changeTone="positive"
              progress={82}
              progressLabel="XP Milestone"
            />
            <Surface variant="elevated" padding="md">
              <Stack gap="sm">
                <Text variant="body-strong">3D Clay Controls</Text>
                <Switch label="Daily Reminders" defaultChecked />
                <Slider label="Goal Pace" defaultValue={70} />
              </Stack>
            </Surface>
          </Grid>

          <Card
            title="Claymorphic Surface"
            subtitle="Inflated 3D Soft Clay Mode"
            description="Activate globally via <ThemeProvider surfaceStyle='clay' enableCssBaseline>"
            actions={
              <Stack direction="row" gap="sm">
                <Button variant="outlined">Skip</Button>
                <Button variant="primary">Continue</Button>
              </Stack>
            }
          >
            <Stack gap="md">
              <Tabs
                items={[
                  { value: "profile", label: "Profile", content: <Input label="Display Name" defaultValue="Studio Clay" /> },
                  { value: "goals", label: "Goals", content: <Progress label="Completion" value={82} /> },
                ]}
              />
              <SegmentedControl
                options={[
                  { label: "Easy", value: "easy" },
                  { label: "Standard", value: "standard" },
                  { label: "Pro", value: "pro" },
                ]}
              />
            </Stack>
          </Card>
        </Stack>
      </Box>
    </ThemeProvider>
  ),
};
