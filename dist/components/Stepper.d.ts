import { type SxProps, type Theme } from "@mui/material/styles";
import type { ReactNode } from "react";
export type StepStatus = "pending" | "active" | "completed" | "success" | "error" | "warning" | "disabled";
export type StepperVariant = "default" | "dot" | "pills";
export type StepperSize = "sm" | "md" | "lg";
export interface StepItem {
    id?: string;
    label: string;
    description?: string;
    optional?: boolean | string;
    status?: StepStatus;
    errorMessage?: string;
    icon?: ReactNode;
    disabled?: boolean;
    completed?: boolean;
    content?: ReactNode;
}
export interface StepperProps {
    steps: StepItem[];
    activeStep: number;
    orientation?: "horizontal" | "vertical";
    variant?: StepperVariant;
    size?: StepperSize;
    alternativeLabel?: boolean;
    nonLinear?: boolean;
    disabled?: boolean;
    connectorVariant?: "solid" | "dashed";
    showStepContent?: boolean;
    onStepClick?: (index: number, step: StepItem) => void;
    sx?: SxProps<Theme>;
}
/**
 * Multi-step progress indicator supporting horizontal/vertical layouts,
 * status states (success, error, warning, disabled), variants (default, dot, pills),
 * custom icons, clickable navigation, and step content panels.
 */
export declare function Stepper({ steps, activeStep, orientation, variant, size, alternativeLabel, nonLinear, disabled, connectorVariant, showStepContent, onStepClick, sx, }: StepperProps): import("react").JSX.Element;
//# sourceMappingURL=Stepper.d.ts.map