import type { SelectOption } from "./Select";
export interface AutocompleteProps {
    label?: string;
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
 * Searchable single-select dropdown backed by MUI Autocomplete.
 */
export declare function Autocomplete({ label, options, value, defaultValue, placeholder, onChange, error, helperText, disabled, fullWidth, }: AutocompleteProps): import("react").JSX.Element;
//# sourceMappingURL=Autocomplete.d.ts.map