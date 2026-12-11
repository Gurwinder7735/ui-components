export interface TextareaProps {
    label?: string;
    name?: string;
    placeholder?: string;
    rows?: number;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    error?: string;
    helperText?: string;
    required?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Multi-line text input backed by MUI TextField.
 */
export declare function Textarea({ label, name, placeholder, rows, value, defaultValue, onChange, error, helperText, required, disabled, fullWidth, }: TextareaProps): import("react").JSX.Element;
//# sourceMappingURL=Textarea.d.ts.map