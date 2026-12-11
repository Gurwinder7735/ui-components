export type InputType = "text" | "email" | "password" | "number" | "search" | "url";
export interface InputProps {
    label?: string;
    name?: string;
    type?: InputType;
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
 * Single-line text input backed by MUI TextField.
 */
export declare function Input({ label, name, type, placeholder, value, defaultValue, onChange, error, helperText, required, disabled, fullWidth, }: InputProps): import("react").JSX.Element;
//# sourceMappingURL=Input.d.ts.map