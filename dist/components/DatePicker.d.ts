export interface DatePickerProps {
    label?: string;
    name?: string;
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    minDate?: string;
    maxDate?: string;
    disableFuture?: boolean;
    disablePast?: boolean;
    disabledDates?: string[];
    clearable?: boolean;
    format?: string;
    error?: string;
    helperText?: string;
    required?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * MUI X DatePicker wrapper emitting ISO YYYY-MM-DD strings with minimal-prop ergonomics.
 */
export declare function DatePicker({ label, name, value, defaultValue, onChange, minDate, maxDate, disableFuture, disablePast, disabledDates, clearable, format, error, helperText, required, disabled, fullWidth, }: DatePickerProps): import("react").JSX.Element;
//# sourceMappingURL=DatePicker.d.ts.map