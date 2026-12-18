import { type ReactNode } from "react";
import { type ChartTone } from "./chartUtils";
export interface HeatmapCell {
    x: number | string;
    y: number | string;
    value: number;
    label?: string;
}
export interface HeatmapClickInfo {
    xLabel: string;
    yLabel: string;
    xIndex: number;
    yIndex: number;
    value: number;
}
export interface HeatmapChartProps {
    xLabels: string[];
    yLabels: string[];
    data: HeatmapCell[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    tone?: ChartTone;
    color?: string;
    showValues?: boolean;
    showLegend?: boolean;
    cellHeight?: number;
    cellGap?: number;
    cellRadius?: number;
    valueFormatter?: (value: number) => string;
    framed?: boolean;
    loading?: boolean;
    emptyMessage?: string;
    onCellClick?: (info: HeatmapClickInfo) => void;
}
/**
 * Two-dimensional matrix heatmap for activity density, cohorts, and correlation grids.
 */
export declare function HeatmapChart({ xLabels, yLabels, data, title, subtitle, actions, tone, color, showValues, showLegend, cellHeight, cellGap, cellRadius, valueFormatter, framed, loading, emptyMessage, onCellClick, }: HeatmapChartProps): import("react").JSX.Element;
//# sourceMappingURL=HeatmapChart.d.ts.map