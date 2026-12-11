import type { ReactNode } from "react";
export type ContainerSize = "sm" | "md" | "lg" | "xl";
export type ContainerPadding = "none" | "sm" | "md" | "lg";
export interface ContainerProps {
    children: ReactNode;
    maxWidth?: ContainerSize;
    padding?: ContainerPadding;
}
/**
 * Centered page-width layout container.
 */
export declare function Container({ children, maxWidth, padding, }: ContainerProps): import("react").JSX.Element;
//# sourceMappingURL=Container.d.ts.map