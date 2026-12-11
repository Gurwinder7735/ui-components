import type { ReactNode } from "react";
export type StackDirection = "row" | "column";
export type StackGap = "xs" | "sm" | "md" | "lg" | "xl";
export type StackAlign = "start" | "center" | "end" | "stretch";
export type StackJustify = "start" | "center" | "end" | "between";
export interface StackProps {
    children: ReactNode;
    direction?: StackDirection;
    gap?: StackGap;
    align?: StackAlign;
    justify?: StackJustify;
    wrap?: boolean;
}
/**
 * Flex layout helper with token-aligned spacing and alignment props.
 */
export declare function Stack({ children, direction, gap, align, justify, wrap, }: StackProps): import("react").JSX.Element;
//# sourceMappingURL=Stack.d.ts.map