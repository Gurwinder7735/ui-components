export interface SliderProps {
    label?: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    showValue?: boolean;
    onChange?: (value: number) => void;
    disabled?: boolean;
}
/**
 * Range slider with optional label and live numeric readout.
 */
export declare function Slider({ label, value, defaultValue, min, max, step, showValue, onChange, disabled, }: SliderProps): import("react").JSX.Element;
//# sourceMappingURL=Slider.d.ts.map