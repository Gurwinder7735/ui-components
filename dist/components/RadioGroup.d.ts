export interface RadioOption {
    label: string;
    value: string;
    description?: string;
    disabled?: boolean;
}
export interface RadioGroupProps {
    label?: string;
    name?: string;
    options: RadioOption[];
    value?: string;
    defaultValue?: string;
    direction?: "row" | "column";
    onChange?: (value: string) => void;
    error?: string;
    disabled?: boolean;
}
/**
 * Single-choice radio group backed by MUI RadioGroup.
 */
export declare function RadioGroup({ label, name, options, value, defaultValue, direction, onChange, error, disabled, }: RadioGroupProps): import("react").JSX.Element;
//# sourceMappingURL=RadioGroup.d.ts.map