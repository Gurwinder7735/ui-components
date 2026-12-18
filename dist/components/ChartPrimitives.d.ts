import type { ReactNode } from "react";
export interface ChartLegendItem {
    id: string;
    label: string;
    color: string;
    hidden?: boolean;
    meta?: string;
}
export interface ChartContainerProps {
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    framed?: boolean;
    loading?: boolean;
    isEmpty?: boolean;
    emptyMessage?: string;
    height?: number;
    children: ReactNode;
}
/**
 * Shared container shell providing consistent header, framing, loading skeleton, and empty state.
 */
export declare function ChartContainer({ title, subtitle, actions, framed, loading, isEmpty, emptyMessage, height, children, }: ChartContainerProps): import("react").JSX.Element;
export interface ChartLegendProps {
    items: ChartLegendItem[];
    onToggle?: (id: string) => void;
    align?: "left" | "center" | "right";
    direction?: "row" | "column";
}
/**
 * Interactive legend supporting series visibility toggling and optional value metadata.
 */
export declare function ChartLegend({ items, onToggle, align, direction, }: ChartLegendProps): import("react").JSX.Element | null;
export interface ChartTooltipRow {
    label: string;
    value: string;
    color: string;
}
export interface ChartTooltipProps {
    title?: string;
    rows: ChartTooltipRow[];
    x: number;
    y: number;
    containerWidth: number;
}
/**
 * Floating chart tooltip that flips horizontally when close to the right edge.
 */
export declare function ChartTooltip({ title, rows, x, y, containerWidth, }: ChartTooltipProps): import("react").JSX.Element | null;
//# sourceMappingURL=ChartPrimitives.d.ts.map