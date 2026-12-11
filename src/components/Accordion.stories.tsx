import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "./Accordion";
import { Text } from "./Text";

const meta = {
  title: "Data Display/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: {
    allowMultiple: false,
    items: [
      {
        id: "1",
        title: "How do I switch themes for a new project?",
        defaultOpen: true,
        content: (
          <Text variant="body-sm" tone="muted">
            Change the themeName prop on ThemeProvider or pass a custom defineProjectTheme config.
          </Text>
        ),
      },
      {
        id: "2",
        title: "Can I use this package outside this monorepo?",
        content: (
          <Text variant="body-sm" tone="muted">
            Yes, publish locally with npm run yalc:publish and add it in another repo using npx yalc add.
          </Text>
        ),
      },
      {
        id: "3",
        title: "Are MUI props exposed to app code?",
        content: (
          <Text variant="body-sm" tone="muted">
            No, all components expose minimal typed wrapper props to keep project code clean.
          </Text>
        ),
      },
    ],
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
