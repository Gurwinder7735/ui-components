import { type ChartTone } from "./chartUtils";
export type SparklineVariant = "line" | "area" | "bar";
export type SparklineCurve = "smooth" | "linear";
export interface SparklineProps {
    data: number[];
    labels?: string[];
    variant?: SparklineVariant;
    curve?: SparklineCurve;
    tone?: ChartTone;
    color?: string;
    height?: number;
    width?: number | string;
    strokeWidth?: number;
    showEndDot?: boolean;
    showMinMax?: boolean;
    referenceValue?: number;
    valueFormatter?: (value: number) => string;
    interactive?: boolean;
    ariaLabel?: string;
}
/**
 * Compact inline trend visualization supporting line, area, and bar sparklines.
 */
export declare function Sparkline({ data, labels, variant, curve, tone, color, height, width, strokeWidth, showEndDot, showMinMax, referenceValue, valueFormatter, interactive, ariaLabel, }: SparklineProps): import("react").JSX.Element;
//# sourceMappingURL=Sparkline.d.ts.map