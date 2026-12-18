import { type ReactNode } from "react";
import { type ChartSeries, type ChartTone } from "./chartUtils";
export type LineChartVariant = "line" | "area";
export type LineChartCurve = "smooth" | "linear";
export interface LineChartReferenceLine {
    value: number;
    label?: string;
    tone?: ChartTone;
}
export interface LinePointClickInfo {
    category: string;
    categoryIndex: number;
    seriesName: string;
    seriesIndex: number;
    value: number;
}
export interface LineChartProps {
    categories: string[];
    series: ChartSeries[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    variant?: LineChartVariant;
    curve?: LineChartCurve;
    stacked?: boolean;
    height?: number;
    strokeWidth?: number;
    showDots?: boolean;
    showGrid?: boolean;
    showLegend?: boolean;
    referenceLine?: LineChartReferenceLine;
    valueFormatter?: (value: number) => string;
    framed?: boolean;
    loading?: boolean;
    emptyMessage?: string;
    onPointClick?: (info: LinePointClickInfo) => void;
}
/**
 * Multi-series responsive line and area chart with smooth/linear curves, reference lines, and hover crosshair.
 */
export declare function LineChart({ categories, series, title, subtitle, actions, variant, curve, stacked, height, strokeWidth, showDots, showGrid, showLegend, referenceLine, valueFormatter, framed, loading, emptyMessage, onPointClick, }: LineChartProps): import("react").JSX.Element;
//# sourceMappingURL=LineChart.d.ts.map