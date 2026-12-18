export interface DateRangeValue {
    start: string;
    end: string;
}
export interface DateRangePreset {
    label: string;
    range: DateRangeValue;
}
export interface DateRangePickerProps {
    label?: string;
    name?: string;
    value?: DateRangeValue;
    defaultValue?: DateRangeValue;
    onChange?: (range: DateRangeValue) => void;
    presets?: DateRangePreset[] | boolean;
    placeholder?: string;
    minDate?: string;
    maxDate?: string;
    disableFuture?: boolean;
    weekStartsOn?: 0 | 1;
    clearable?: boolean;
    calendars?: 1 | 2;
    locale?: string;
    error?: string;
    helperText?: string;
    required?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
}
/**
 * Dual-calendar MUI popover date-range picker with quick presets and hover preview.
 */
export declare function DateRangePicker({ label, name, value, defaultValue, onChange, presets, placeholder, minDate, maxDate, disableFuture, weekStartsOn, clearable, calendars, locale, error, helperText, required, disabled, fullWidth, }: DateRangePickerProps): import("react").JSX.Element;
//# sourceMappingURL=DateRangePicker.d.ts.map