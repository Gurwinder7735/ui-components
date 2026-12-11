export type RatingSize = "sm" | "md" | "lg";
export interface RatingProps {
    label?: string;
    value?: number;
    defaultValue?: number;
    max?: number;
    readOnly?: boolean;
    size?: RatingSize;
    onChange?: (value: number) => void;
}
/**
 * Star rating display and input backed by MUI Rating.
 */
export declare function Rating({ label, value, defaultValue, max, readOnly, size, onChange, }: RatingProps): import("react").JSX.Element;
//# sourceMappingURL=Rating.d.ts.map