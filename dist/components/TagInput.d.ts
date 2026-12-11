export interface TagInputProps {
    label?: string;
    value?: string[];
    defaultValue?: string[];
    placeholder?: string;
    maxTags?: number;
    onChange?: (tags: string[]) => void;
    error?: string;
    helperText?: string;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Multi-tag input supporting Enter/comma addition and Backspace removal.
 */
export declare function TagInput({ label, value, defaultValue, placeholder, maxTags, onChange, error, helperText, disabled, fullWidth, }: TagInputProps): import("react").JSX.Element;
//# sourceMappingURL=TagInput.d.ts.map