export interface DateInputProps {
    label?: string;
    name?: string;
    value?: string;
    defaultValue?: string;
    min?: string;
    max?: string;
    onChange?: (value: string) => void;
    error?: string;
    helperText?: string;
    required?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Native date picker input using ISO YYYY-MM-DD strings.
 */
export declare function DateInput({ label, name, value, defaultValue, min, max, onChange, error, helperText, required, disabled, fullWidth, }: DateInputProps): import("react").JSX.Element;
//# sourceMappingURL=DateInput.d.ts.map