export type TimelineTone = "neutral" | "primary" | "success" | "warning" | "error";
export interface TimelineItem {
    id: string;
    title: string;
    description?: string;
    timestamp?: string;
    tone?: TimelineTone;
}
export interface TimelineProps {
    items: TimelineItem[];
}
/**
 * Vertical chronological timeline for activity logs, orders, and milestones.
 */
export declare function Timeline({ items }: TimelineProps): import("react").JSX.Element;
//# sourceMappingURL=Timeline.d.ts.map