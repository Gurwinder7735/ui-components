export type SkeletonVariant = "text" | "rect" | "circle" | "paragraph" | "card" | "table" | "list" | "stats" | "profile";
export interface SkeletonProps {
    variant?: SkeletonVariant;
    width?: number | string;
    height?: number | string;
    lines?: number;
    rows?: number;
    columns?: number;
    count?: number;
    animated?: boolean;
}
/**
 * Loading placeholder supporting primitive shapes and composite layout presets.
 */
export declare function Skeleton({ variant, width, height, lines, rows, columns, count, animated, }: SkeletonProps): import("react").JSX.Element;
//# sourceMappingURL=Skeleton.d.ts.map