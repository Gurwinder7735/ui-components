import { type ReactNode } from "react";
import type { StatChangeTone } from "./StatCard";
import { type ChartTone } from "./chartUtils";
export type MetricBreakdownVariant = "both" | "stacked-bar" | "rows";
export interface MetricBreakdownItem {
    id?: string;
    label: string;
    value: number;
    displayValue?: string;
    change?: string;
    changeTone?: StatChangeTone;
    tone?: ChartTone;
    color?: string;
}
export interface MetricBreakdownProps {
    items: MetricBreakdownItem[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    totalLabel?: string;
    totalValue?: string | number;
    variant?: MetricBreakdownVariant;
    showPercentage?: boolean;
    valueFormatter?: (value: number) => string;
    framed?: boolean;
    loading?: boolean;
    emptyMessage?: string;
}
/**
 * Proportional horizontal breakdown bar paired with tabular metric rows and optional deltas.
 */
export declare function MetricBreakdown({ items, title, subtitle, actions, totalLabel, totalValue, variant, showPercentage, valueFormatter, framed, loading, emptyMessage, }: MetricBreakdownProps): import("react").JSX.Element;
//# sourceMappingURL=MetricBreakdown.d.ts.map