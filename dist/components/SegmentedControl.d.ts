export interface SegmentedOption {
    label: string;
    value: string;
    disabled?: boolean;
}
export interface SegmentedControlProps {
    options: SegmentedOption[];
    value?: string;
    defaultValue?: string;
    size?: "sm" | "md";
    onChange?: (value: string) => void;
}
/**
 * Exclusive segmented toggle control backed by MUI ToggleButtonGroup.
 */
export declare function SegmentedControl({ options, value, defaultValue, size, onChange, }: SegmentedControlProps): import("react").JSX.Element;
//# sourceMappingURL=SegmentedControl.d.ts.map