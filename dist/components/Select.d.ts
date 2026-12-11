export interface SelectOption {
    label: string;
    value: string;
}
export interface SelectProps {
    label?: string;
    name?: string;
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    onChange?: (value: string) => void;
    error?: string;
    helperText?: string;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Dropdown selector backed by MUI Select.
 */
export declare function Select({ label, name, options, value, defaultValue, placeholder, onChange, error, helperText, disabled, fullWidth, }: SelectProps): import("react").JSX.Element;
//# sourceMappingURL=Select.d.ts.map