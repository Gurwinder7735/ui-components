import type { ReactNode } from "react";
export type GridColumns = 1 | 2 | 3 | 4;
export type GridGap = "sm" | "md" | "lg";
export interface GridProps {
    children: ReactNode;
    columns?: GridColumns;
    gap?: GridGap;
}
/**
 * Responsive multi-column grid layout.
 */
export declare function Grid({ children, columns, gap }: GridProps): import("react").JSX.Element;
//# sourceMappingURL=Grid.d.ts.map