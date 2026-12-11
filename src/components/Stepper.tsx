"use client";

import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import MuiStepper from "@mui/material/Stepper";
import Typography from "@mui/material/Typography";

export interface StepItem {
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: StepItem[];
  activeStep: number;
  orientation?: "horizontal" | "vertical";
}

/**
 * Multi-step progress indicator for onboarding and checkout flows.
 */
export function Stepper({
  steps,
  activeStep,
  orientation = "horizontal",
}: StepperProps) {
  return (
    <MuiStepper activeStep={activeStep} orientation={orientation}>
      {steps.map((step, idx) => (
        <Step key={`${step.label}-${idx}`}>
          <StepLabel
            optional={
              step.description ? (
                <Typography variant="caption" color="text.secondary">
                  {step.description}
                </Typography>
              ) : undefined
            }
          >
            {step.label}
          </StepLabel>
        </Step>
      ))}
    </MuiStepper>
  );
}
