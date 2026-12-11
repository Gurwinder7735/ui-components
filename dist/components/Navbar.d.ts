import type { ReactNode } from "react";
export interface NavbarLink {
    label: string;
    href: string;
    active?: boolean;
}
export interface NavbarProps {
    brand: ReactNode;
    links?: NavbarLink[];
    actions?: ReactNode;
    sticky?: boolean;
    fullWidth?: boolean;
}
/**
 * Top navigation header backed by MUI AppBar and Toolbar.
 */
export declare function Navbar({ brand, links, actions, sticky, fullWidth, }: NavbarProps): import("react").JSX.Element;
//# sourceMappingURL=Navbar.d.ts.map