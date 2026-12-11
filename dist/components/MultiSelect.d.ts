import type { SelectOption } from "./Select";
export interface MultiSelectProps {
    label?: string;
    name?: string;
    options: SelectOption[];
    value?: string[];
    defaultValue?: string[];
    placeholder?: string;
    onChange?: (values: string[]) => void;
    error?: string;
    helperText?: string;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Multi-value selector displaying chosen options as chips.
 */
export declare function MultiSelect({ label, name, options, value, defaultValue, placeholder, onChange, error, helperText, disabled, fullWidth, }: MultiSelectProps): import("react").JSX.Element;
//# sourceMappingURL=MultiSelect.d.ts.map