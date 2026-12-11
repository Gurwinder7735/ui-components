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
export declare function Stepper({ steps, activeStep, orientation, }: StepperProps): import("react").JSX.Element;
//# sourceMappingURL=Stepper.d.ts.map