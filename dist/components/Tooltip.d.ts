import type { ReactElement } from "react";
export type TooltipPlacement = "top" | "bottom" | "left" | "right";
export interface TooltipProps {
    content: string;
    placement?: TooltipPlacement;
    children: ReactElement;
}
/**
 * Hover and focus hint label backed by MUI Tooltip.
 */
export declare function Tooltip({ content, placement, children, }: TooltipProps): import("react").JSX.Element;
//# sourceMappingURL=Tooltip.d.ts.map