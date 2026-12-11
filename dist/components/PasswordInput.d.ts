export interface PasswordInputProps {
    label?: string;
    name?: string;
    placeholder?: string;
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
 * Password field with built-in show/hide visibility toggle.
 */
export declare function PasswordInput({ label, name, placeholder, value, defaultValue, onChange, error, helperText, required, disabled, fullWidth, }: PasswordInputProps): import("react").JSX.Element;
//# sourceMappingURL=PasswordInput.d.ts.map