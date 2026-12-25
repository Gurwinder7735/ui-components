export interface QuantityStepperProps {
    value: number;
    min?: number;
    max?: number;
    size?: "sm" | "md";
    disabled?: boolean;
    label?: string;
    onChange: (nextValue: number) => void;
}
/**
 * Tactile +/- quantity selector styled with active theme tokens.
 */
export declare function QuantityStepper({ value, min, max, size, disabled, label, onChange, }: QuantityStepperProps): import("react").JSX.Element;
//# sourceMappingURL=QuantityStepper.d.ts.map