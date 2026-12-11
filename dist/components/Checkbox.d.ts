export interface CheckboxProps {
    label: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
}
/**
 * Labeled boolean checkbox backed by MUI Checkbox.
 */
export declare function Checkbox({ label, checked, defaultChecked, onChange, disabled, }: CheckboxProps): import("react").JSX.Element;
//# sourceMappingURL=Checkbox.d.ts.map