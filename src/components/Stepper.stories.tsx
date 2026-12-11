import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Stack } from "./Stack";
import { Stepper } from "./Stepper";

const meta = {
  title: "Navigation/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  args: {
    activeStep: 1,
    orientation: "horizontal",
    steps: [
      { label: "Project Info", description: "Name & scope" },
      { label: "Theme Preset", description: "Colors & radius" },
      { label: "Publish", description: "Yalc or npm" },
    ],
  },
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [step, setStep] = useState(args.activeStep);
    return (
      <Stack gap="lg">
        <Stepper {...args} activeStep={step} />
        <Stack direction="row" gap="sm">
          <Button
            variant="outlined"
            size="sm"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
          >
            Back
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={step >= args.steps.length}
            onClick={() => setStep((s) => Math.min(args.steps.length, s + 1))}
          >
            Next
          </Button>
        </Stack>
      </Stack>
    );
  },
};
