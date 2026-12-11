export type ProgressTone = "primary" | "success" | "warning" | "error";
export interface ProgressProps {
    value: number;
    label?: string;
    showValue?: boolean;
    tone?: ProgressTone;
}
/**
 * Determinate progress bar backed by MUI LinearProgress.
 */
export declare function Progress({ value, label, showValue, tone, }: ProgressProps): import("react").JSX.Element;
//# sourceMappingURL=Progress.d.ts.map