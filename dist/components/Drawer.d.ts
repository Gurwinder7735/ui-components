import type { ReactNode } from "react";
export type DrawerAnchor = "left" | "right";
export type DrawerWidth = "sm" | "md" | "lg";
export interface DrawerProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    anchor?: DrawerAnchor;
    width?: DrawerWidth;
    actions?: ReactNode;
    children: ReactNode;
}
/**
 * Slide-out panel for navigation menus, filters, or detail views.
 */
export declare function Drawer({ open, onClose, title, anchor, width, actions, children, }: DrawerProps): import("react").JSX.Element;
//# sourceMappingURL=Drawer.d.ts.map