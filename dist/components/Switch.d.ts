export interface SwitchProps {
    label: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
}
/**
 * Labeled toggle switch backed by MUI Switch.
 */
export declare function Switch({ label, checked, defaultChecked, onChange, disabled, }: SwitchProps): import("react").JSX.Element;
//# sourceMappingURL=Switch.d.ts.map