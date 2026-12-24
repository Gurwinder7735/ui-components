import AttachMoneyRounded from "@mui/icons-material/AttachMoneyRounded";
import Inventory2Rounded from "@mui/icons-material/Inventory2Rounded";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import PhotoCameraRounded from "@mui/icons-material/PhotoCameraRounded";
import PublishRounded from "@mui/icons-material/PublishRounded";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "./Button";
import { Stack } from "./Stack";
import { Stepper, type StepItem } from "./Stepper";
import { Surface } from "./Surface";

const meta = {
  title: "Navigation/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  args: {
    activeStep: 1,
    orientation: "horizontal",
    variant: "default",
    size: "md",
    alternativeLabel: false,
    nonLinear: false,
    disabled: false,
    connectorVariant: "solid",
    steps: [
      { label: "Project Info", description: "Name & scope" },
      { label: "Theme Preset", description: "Colors & radius" },
      { label: "Publish", description: "Yalc or npm" },
    ],
  },
  argTypes: {
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    variant: { control: "select", options: ["default", "dot", "pills"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    connectorVariant: { control: "select", options: ["solid", "dashed"] },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
  render: (args) => {
    const [step, setStep] = useState(args.activeStep);
    return (
      <Stack gap="lg">
        <Stepper
          {...args}
          activeStep={step}
          onStepClick={(idx) => setStep(idx)}
        />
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

const ecommerceProductSteps: StepItem[] = [
  {
    id: "details",
    label: "Basic Details",
    description: "Title, SKU & category",
    status: "success",
    icon: <Inventory2Rounded />,
  },
  {
    id: "media",
    label: "Media & Gallery",
    description: "Product photos & video",
    status: "active",
    icon: <PhotoCameraRounded />,
  },
  {
    id: "pricing",
    label: "Pricing & Stock",
    description: "Set unit price & inventory",
    status: "error",
    errorMessage: "SKU price is required before publishing",
    icon: <AttachMoneyRounded />,
  },
  {
    id: "shipping",
    label: "Shipping",
    description: "Weight & dimensions",
    optional: true,
    icon: <LocalShippingRounded />,
  },
  {
    id: "publish",
    label: "Publish",
    description: "Blocked until errors fixed",
    disabled: true,
    icon: <PublishRounded />,
  },
];

export const EcommerceAddProduct: Story = {
  render: () => {
    const [active, setActive] = useState(1);
    const [orientation, setOrientation] = useState<"horizontal" | "vertical">(
      "horizontal",
    );

    return (
      <Stack gap="lg">
        <Stack direction="row" gap="sm">
          <Button
            size="sm"
            variant={orientation === "horizontal" ? "primary" : "outlined"}
            onClick={() => setOrientation("horizontal")}
          >
            Horizontal
          </Button>
          <Button
            size="sm"
            variant={orientation === "vertical" ? "primary" : "outlined"}
            onClick={() => setOrientation("vertical")}
          >
            Vertical
          </Button>
        </Stack>

        <Stepper
          steps={ecommerceProductSteps}
          activeStep={active}
          orientation={orientation}
          nonLinear
          onStepClick={(idx) => setActive(idx)}
        />
      </Stack>
    );
  },
};

export const PillsVariant: Story = {
  render: () => {
    const [active, setActive] = useState(1);
    return (
      <Stepper
        variant="pills"
        nonLinear
        activeStep={active}
        onStepClick={(idx) => setActive(idx)}
        steps={ecommerceProductSteps}
      />
    );
  },
};

export const VerticalWithStepContent: Story = {
  render: () => {
    const [active, setActive] = useState(1);
    const steps: StepItem[] = [
      {
        label: "Product Details",
        description: "Name, brand & category",
        status: "success",
        content: (
          <Surface padding="sm" variant="outlined">
            <Typography variant="body2">
              Basic details verified: Wireless Noise-Canceling Headphones (SKU-4092).
            </Typography>
          </Surface>
        ),
      },
      {
        label: "Upload Product Images",
        description: "Add main & gallery photos",
        content: (
          <Surface padding="sm" variant="outlined">
            <Stack gap="sm">
              <Typography variant="body2">
                Upload at least 1 hero image and up to 6 gallery shots.
              </Typography>
              <Stack direction="row" gap="sm">
                <Button size="sm" variant="outlined" onClick={() => setActive(0)}>
                  Back
                </Button>
                <Button size="sm" variant="primary" onClick={() => setActive(2)}>
                  Continue to Pricing
                </Button>
              </Stack>
            </Stack>
          </Surface>
        ),
      },
      {
        label: "Pricing & Taxes",
        description: "Unit price & GST",
        status: "warning",
        content: (
          <Surface padding="sm" variant="outlined">
            <Stack gap="sm">
              <Typography variant="body2">
                Review tax class before enabling storefront listing.
              </Typography>
              <Stack direction="row" gap="sm">
                <Button size="sm" variant="outlined" onClick={() => setActive(1)}>
                  Back
                </Button>
                <Button size="sm" variant="primary" onClick={() => setActive(3)}>
                  Continue
                </Button>
              </Stack>
            </Stack>
          </Surface>
        ),
      },
      {
        label: "Go Live",
        description: "Pending review",
        disabled: true,
      },
    ];

    return (
      <Stepper
        orientation="vertical"
        activeStep={active}
        nonLinear
        onStepClick={(idx) => setActive(idx)}
        steps={steps}
      />
    );
  },
};

export const DotVariant: Story = {
  args: {
    variant: "dot",
    alternativeLabel: true,
    connectorVariant: "dashed",
    activeStep: 1,
    steps: [
      { label: "Details", status: "success" },
      { label: "Media", status: "active" },
      { label: "Pricing", status: "error", errorMessage: "Missing price" },
      { label: "Publish", disabled: true },
    ],
  },
};
