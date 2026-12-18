export interface SearchInputProps {
    placeholder?: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
    disabled?: boolean;
    fullWidth?: boolean;
    /** Accessible label for the clear button (default `"Clear search"`). */
    clearAriaLabel?: string;
}
/**
 * Search input with leading search icon and one-click clear button.
 */
export declare function SearchInput({ placeholder, value, defaultValue, onChange, onSearch, disabled, fullWidth, clearAriaLabel, }: SearchInputProps): import("react").JSX.Element;
//# sourceMappingURL=SearchInput.d.ts.map