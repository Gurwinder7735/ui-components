export interface TimeInputProps {
    label?: string;
    name?: string;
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
 * Native time picker input using HH:MM strings.
 */
export declare function TimeInput({ label, name, value, defaultValue, onChange, error, helperText, required, disabled, fullWidth, }: TimeInputProps): import("react").JSX.Element;
//# sourceMappingURL=TimeInput.d.ts.map