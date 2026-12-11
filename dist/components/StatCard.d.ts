export type StatChangeTone = "positive" | "negative" | "neutral";
export interface StatCardProps {
    label: string;
    value: string | number;
    change?: string;
    changeTone?: StatChangeTone;
    helperText?: string;
}
/**
 * Compact KPI metric display card.
 */
export declare function StatCard({ label, value, change, changeTone, helperText, }: StatCardProps): import("react").JSX.Element;
//# sourceMappingURL=StatCard.d.ts.map