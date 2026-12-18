import { type ReactNode } from "react";
import { type ChartSeries } from "./chartUtils";
export type BarChartLayout = "vertical" | "horizontal";
export interface BarClickInfo {
    category: string;
    categoryIndex: number;
    seriesName: string;
    seriesIndex: number;
    value: number;
}
export interface BarChartProps {
    categories: string[];
    series: ChartSeries[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    layout?: BarChartLayout;
    stacked?: boolean;
    height?: number;
    showGrid?: boolean;
    showLegend?: boolean;
    showValues?: boolean;
    valueFormatter?: (value: number) => string;
    barRadius?: number;
    framed?: boolean;
    loading?: boolean;
    emptyMessage?: string;
    onBarClick?: (info: BarClickInfo) => void;
}
/**
 * Responsive vertical and horizontal bar chart supporting grouped and stacked series.
 */
export declare function BarChart({ categories, series, title, subtitle, actions, layout, stacked, height, showGrid, showLegend, showValues, valueFormatter, barRadius, framed, loading, emptyMessage, onBarClick, }: BarChartProps): import("react").JSX.Element;
//# sourceMappingURL=BarChart.d.ts.map