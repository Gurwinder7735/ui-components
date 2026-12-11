export interface NumberInputProps {
    label?: string;
    name?: string;
    placeholder?: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    onChange?: (value: number | undefined) => void;
    error?: string;
    helperText?: string;
    required?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Numeric input that converts values cleanly to number | undefined.
 */
export declare function NumberInput({ label, name, placeholder, value, defaultValue, min, max, step, onChange, error, helperText, required, disabled, fullWidth, }: NumberInputProps): import("react").JSX.Element;
//# sourceMappingURL=NumberInput.d.ts.map