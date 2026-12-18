import { type ReactNode } from "react";
import { type ChartTone } from "./chartUtils";
export type DonutChartVariant = "donut" | "pie";
export type DonutLegendPosition = "right" | "bottom";
export interface DonutChartSegment {
    id?: string;
    label: string;
    value: number;
    tone?: ChartTone;
    color?: string;
}
export interface DonutChartProps {
    data: DonutChartSegment[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    variant?: DonutChartVariant;
    size?: number;
    thickness?: number;
    padAngle?: number;
    centerLabel?: string;
    centerValue?: string | number;
    showLegend?: boolean;
    legendPosition?: DonutLegendPosition;
    valueFormatter?: (value: number) => string;
    framed?: boolean;
    loading?: boolean;
    emptyMessage?: string;
    onSegmentClick?: (segment: DonutChartSegment, index: number) => void;
}
/**
 * Interactive donut and pie chart with center KPI summary and toggleable percentage legend.
 */
export declare function DonutChart({ data, title, subtitle, actions, variant, size, thickness, padAngle, centerLabel, centerValue, showLegend, legendPosition, valueFormatter, framed, loading, emptyMessage, onSegmentClick, }: DonutChartProps): import("react").JSX.Element;
//# sourceMappingURL=DonutChart.d.ts.map