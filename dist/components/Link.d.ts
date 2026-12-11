import type { ReactNode } from "react";
export interface LinkProps {
    href: string;
    children: ReactNode;
    external?: boolean;
    underline?: "none" | "hover" | "always";
}
/**
 * Theme-styled hyperlink wrapper.
 */
export declare function Link({ href, children, external, underline, }: LinkProps): import("react").JSX.Element;
//# sourceMappingURL=Link.d.ts.map