import type { Meta, StoryObj } from "@storybook/react-vite";
import { Container } from "./Container";
import { Heading } from "./Heading";
import { Section } from "./Section";
import { Text } from "./Text";

const meta = {
  title: "Layout/Section",
  component: Section,
  tags: ["autodocs"],
  args: {
    surface: "subtle",
    spacing: "md",
    children: (
      <Container maxWidth="md" padding="none">
        <Heading variant="h2">Section Wrapper</Heading>
        <Text variant="body" tone="muted">
          Consistent vertical spacing and alternating background surfaces.
        </Text>
      </Container>
    ),
  },
  argTypes: {
    surface: { control: "select", options: ["default", "subtle", "paper"] },
    spacing: { control: "select", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
