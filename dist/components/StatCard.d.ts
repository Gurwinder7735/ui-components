import type { ReactNode } from "react";
import { type IconName } from "./Icon";
import { type SparklineVariant } from "./Sparkline";
import type { ChartTone } from "./chartUtils";
export type StatChangeTone = "positive" | "negative" | "neutral";
export interface StatCardProps {
    label: string;
    value: string | number;
    change?: string;
    changeTone?: StatChangeTone;
    helperText?: string;
    icon?: IconName | ReactNode;
    sparkline?: number[];
    sparklineLabels?: string[];
    sparklineVariant?: SparklineVariant;
    sparklineTone?: ChartTone;
    progress?: number;
    progressLabel?: string;
    footer?: ReactNode;
}
/**
 * Compact KPI metric display card with optional icon, sparkline, and target progress bar.
 */
export declare function StatCard({ label, value, change, changeTone, helperText, icon, sparkline, sparklineLabels, sparklineVariant, sparklineTone, progress, progressLabel, footer, }: StatCardProps): import("react").JSX.Element;
//# sourceMappingURL=StatCard.d.ts.map