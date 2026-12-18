import type { Theme } from "@mui/material/styles";
import { type RefObject } from "react";
export type ChartTone = "primary" | "secondary" | "success" | "warning" | "error" | "info" | "neutral";
export interface ChartSeries {
    id?: string;
    name: string;
    data: number[];
    tone?: ChartTone;
    color?: string;
}
export interface ChartPoint {
    x: number;
    y: number;
}
export interface NiceScale {
    min: number;
    max: number;
    step: number;
    ticks: number[];
}
/**
 * Resolves a series or segment color from explicit hex, semantic tone, or cycle index.
 */
export declare function resolveChartColor(theme: Theme, options?: {
    tone?: ChartTone;
    color?: string;
    index?: number;
}): string;
/**
 * Computes human-readable axis bounds and evenly spaced tick marks.
 */
export declare function computeNiceScale(rawMin: number, rawMax: number, maxTicks?: number): NiceScale;
/**
 * Builds a straight SVG polyline path from points.
 */
export declare function buildLinearPath(points: ChartPoint[]): string;
/**
 * Builds a monotone cubic Hermite spline path that avoids overshoot between points.
 */
export declare function buildSmoothPath(points: ChartPoint[]): string;
/**
 * Formats numbers compactly for axis tick labels (e.g., 1.2K, 3.4M).
 */
export declare function formatAxisNumber(value: number, formatter?: (value: number) => string): string;
/**
 * Formats full numbers for tooltips and value readouts.
 */
export declare function formatTooltipValue(value: number, formatter?: (value: number) => string): string;
/**
 * Measures container width reactively with ResizeObserver.
 */
export declare function useContainerWidth(ref: RefObject<HTMLElement | null>, fallback?: number): number;
/**
 * Converts polar coordinates (0 deg at 12 o'clock, clockwise) into Cartesian coordinates.
 */
export declare function polarToCartesian(cx: number, cy: number, radius: number, angleInDegrees: number): ChartPoint;
/**
 * Builds an SVG arc path from startAngle to endAngle (in degrees, 0 at 12 o'clock).
 */
export declare function describeArcPath(cx: number, cy: number, radius: number, startAngle: number, endAngle: number): string;
/**
 * Builds an SVG donut/pie wedge path between innerRadius and outerRadius.
 */
export declare function describeRingSegmentPath(cx: number, cy: number, outerRadius: number, innerRadius: number, startAngle: number, endAngle: number): string;
//# sourceMappingURL=chartUtils.d.ts.map