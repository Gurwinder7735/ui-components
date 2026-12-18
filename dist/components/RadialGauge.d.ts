import type { ReactNode } from "react";
import { type ChartTone } from "./chartUtils";
export type RadialGaugeVariant = "semi" | "ring";
export type RadialGaugeSize = "sm" | "md" | "lg";
export interface RadialGaugeProps {
    value: number;
    min?: number;
    max?: number;
    label?: string;
    subtitle?: string;
    actions?: ReactNode;
    variant?: RadialGaugeVariant;
    size?: RadialGaugeSize;
    thickness?: number;
    tone?: ChartTone | "auto";
    valueFormatter?: (value: number) => string;
    showMinMax?: boolean;
    framed?: boolean;
}
/**
 * Circular or semi-circular radial KPI meter with smooth arc fill and semantic threshold coloring.
 */
export declare function RadialGauge({ value, min, max, label, subtitle, actions, variant, size, thickness, tone, valueFormatter, showMinMax, framed, }: RadialGaugeProps): import("react").JSX.Element;
//# sourceMappingURL=RadialGauge.d.ts.map