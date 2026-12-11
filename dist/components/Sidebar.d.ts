import { type ReactNode } from "react";
import { type IconName } from "./Icon";
export type SidebarBadgeTone = "primary" | "neutral" | "success" | "warning" | "error";
export interface SidebarSubItem {
    label: string;
    href?: string;
    active?: boolean;
    badge?: string | number;
    badgeTone?: SidebarBadgeTone;
    disabled?: boolean;
    onClick?: () => void;
}
export interface SidebarItem {
    label: string;
    href?: string;
    icon?: IconName | ReactNode;
    active?: boolean;
    badge?: string | number;
    badgeTone?: SidebarBadgeTone;
    disabled?: boolean;
    onClick?: () => void;
    children?: SidebarSubItem[];
    defaultOpen?: boolean;
}
export interface SidebarSection {
    title?: string;
    items: SidebarItem[];
}
export type SidebarVariant = "default" | "compact" | "floating" | "tinted";
export type SidebarActiveVariant = "soft" | "pill" | "bar" | "subtle";
export type SidebarWidth = "sm" | "md" | "lg";
export interface SidebarProps {
    sections: SidebarSection[];
    variant?: SidebarVariant;
    activeVariant?: SidebarActiveVariant;
    width?: SidebarWidth;
    bordered?: boolean;
    collapsible?: boolean;
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    header?: ReactNode;
    collapsedHeader?: ReactNode;
    footer?: ReactNode;
}
/**
 * Multi-variant, collapsible sidebar navigation with icon support and nested sub-menus.
 */
export declare function Sidebar({ sections, variant, activeVariant, width, bordered, collapsible, collapsed, defaultCollapsed, onCollapsedChange, header, collapsedHeader, footer, }: SidebarProps): import("react").JSX.Element;
//# sourceMappingURL=Sidebar.d.ts.map