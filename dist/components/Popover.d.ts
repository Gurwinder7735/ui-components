import { type ReactNode } from "react";
export type PopoverPlacement = "bottom-start" | "bottom" | "bottom-end" | "top";
export interface PopoverProps {
    trigger: ReactNode;
    children: ReactNode;
    placement?: PopoverPlacement;
}
/**
 * Click-triggered floating content panel backed by MUI Popover.
 */
export declare function Popover({ trigger, children, placement, }: PopoverProps): import("react").JSX.Element;
//# sourceMappingURL=Popover.d.ts.map