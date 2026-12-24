import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderWithTheme } from "../test/renderWithTheme";
import { Stepper, type StepItem } from "./Stepper";

const sampleSteps: StepItem[] = [
  { label: "Details", description: "Title & SKU", status: "success" },
  { label: "Media", description: "Product photos", status: "active" },
  {
    label: "Pricing",
    description: "Set price",
    status: "error",
    errorMessage: "Price is required",
  },
  { label: "Shipping", optional: true },
  { label: "Publish", description: "Locked", disabled: true },
];

describe("Stepper", () => {
  it("renders horizontal steps with success, errorMessage, optional, and disabled states", () => {
    renderWithTheme(<Stepper steps={sampleSteps} activeStep={1} />);

    expect(screen.getByText("Details")).toBeInTheDocument();
    expect(screen.getByText("Media")).toBeInTheDocument();
    expect(screen.getByText("Price is required")).toBeInTheDocument();
    expect(screen.getByText("Optional")).toBeInTheDocument();
    expect(screen.getByText("Publish")).toBeInTheDocument();
  });

  it("handles clickable navigation and blocks disabled steps", () => {
    const onStepClick = vi.fn();
    renderWithTheme(
      <Stepper
        steps={sampleSteps}
        activeStep={1}
        nonLinear
        onStepClick={onStepClick}
      />,
    );

    fireEvent.click(screen.getByRole("tab", { name: /Details/i }));
    expect(onStepClick).toHaveBeenCalledWith(0, sampleSteps[0]);

    fireEvent.click(screen.getByRole("tab", { name: /Shipping/i }));
    expect(onStepClick).toHaveBeenCalledWith(3, sampleSteps[3]);

    expect(
      screen.queryByRole("tab", { name: /Publish/i }),
    ).not.toBeInTheDocument();
  });

  it("renders pills variant and vertical step content", () => {
    const onStepClick = vi.fn();
    const { rerender } = renderWithTheme(
      <Stepper
        variant="pills"
        steps={[
          ...sampleSteps.slice(0, 2),
          { label: "Publish", disabled: true },
        ]}
        activeStep={1}
        nonLinear
        onStepClick={onStepClick}
      />,
    );

    const publishPill = screen.getByRole("button", { name: /Publish/i });
    expect(publishPill).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Details/i }));
    expect(onStepClick).toHaveBeenCalledTimes(1);

    rerender(
      <Stepper
        orientation="vertical"
        activeStep={0}
        steps={[
          {
            label: "Step 1",
            content: <div>Step 1 panel body</div>,
          },
          {
            label: "Step 2",
            content: <div>Step 2 panel body</div>,
          },
        ]}
      />,
    );

    expect(screen.getByText("Step 1 panel body")).toBeInTheDocument();
  });
});
