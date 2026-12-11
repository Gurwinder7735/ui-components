import type { Meta, StoryObj } from "@storybook/react-vite";
import { textVariantTokens, type TextVariant } from "../tokens";
import { Card } from "./Card";
import { Stack } from "./Stack";
import { Text } from "./Text";

const allVariants = Object.keys(textVariantTokens) as TextVariant[];

const meta = {
  title: "Typography/Text",
  component: Text,
  tags: ["autodocs"],
  args: {
    children: "Design-system text controlled strictly via semantic variants.",
    variant: "body",
    tone: "default",
    align: "left",
    truncate: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: allVariants,
    },
    tone: {
      control: "select",
      options: [
        "default",
        "muted",
        "primary",
        "secondary",
        "success",
        "warning",
        "error",
      ],
    },
    align: {
      control: "select",
      options: ["left", "center", "right"],
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TypeScale: Story = {
  render: () => (
    <Stack gap="md">
      {allVariants.map((variant) => {
        const spec = textVariantTokens[variant];
        return (
          <Card key={variant} padding="sm">
            <Stack gap="xs">
              <Stack direction="row" gap="sm" align="center" wrap>
                <Text variant="code" tone="primary">
                  {variant}
                </Text>
                <Text variant="caption" tone="muted">
                  {spec.fontSize} · weight {spec.fontWeight} · lh {spec.lineHeight} · {spec.description}
                </Text>
              </Stack>
              <Text variant={variant}>
                {variant === "metric"
                  ? "$128,450"
                  : variant === "code"
                    ? 'themeName="emerald"'
                    : variant === "overline"
                      ? "Design System Eyebrow"
                      : "The quick brown fox jumps over the lazy dog"}
              </Text>
            </Stack>
          </Card>
        );
      })}
    </Stack>
  ),
};

export const Tones: Story = {
  render: () => (
    <Stack gap="xs">
      <Text variant="body" tone="default">Default body tone</Text>
      <Text variant="body" tone="muted">Muted secondary tone</Text>
      <Text variant="body-strong" tone="primary">Primary brand tone</Text>
      <Text variant="body-strong" tone="secondary">Secondary brand tone</Text>
      <Text variant="body" tone="success">Success status tone</Text>
      <Text variant="body" tone="warning">Warning status tone</Text>
      <Text variant="body" tone="error">Error status tone</Text>
    </Stack>
  ),
};
