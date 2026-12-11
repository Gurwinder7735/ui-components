import type { Meta, StoryObj } from "@storybook/react-vite";
import { CodeBlock } from "./CodeBlock";

const meta = {
  title: "Data Display/CodeBlock",
  component: CodeBlock,
  tags: ["autodocs"],
  args: {
    title: "app/layout.tsx",
    language: "tsx",
    showCopy: true,
    code: `import { ThemeProvider } from "@workspace/ui-components";

export default function RootLayout({ children }) {
  return (
    <ThemeProvider themeName="emerald" mode="light">
      {children}
    </ThemeProvider>
  );
}`,
  },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
