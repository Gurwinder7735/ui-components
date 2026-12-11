import type { ReactNode } from "react";
export interface FooterLink {
    label: string;
    href: string;
}
export interface FooterColumn {
    title: string;
    links: FooterLink[];
}
export interface FooterProps {
    brand?: ReactNode;
    description?: string;
    columns?: FooterColumn[];
    copyright?: string;
    fullWidth?: boolean;
}
/**
 * Multi-column website footer styled from active theme tokens.
 */
export declare function Footer({ brand, description, columns, copyright, fullWidth, }: FooterProps): import("react").JSX.Element;
//# sourceMappingURL=Footer.d.ts.map