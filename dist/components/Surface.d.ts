import type { ReactNode } from "react";
export type SurfaceVariant = "flat" | "outlined" | "elevated";
export type SurfacePadding = "none" | "sm" | "md" | "lg";
export type SurfaceRadius = "sm" | "md" | "lg";
export interface SurfaceProps {
    children: ReactNode;
    variant?: SurfaceVariant;
    padding?: SurfacePadding;
    radius?: SurfaceRadius;
}
/**
 * Generic themed surface container for panels, callouts, and grouped content.
 */
export declare function Surface({ children, variant, padding, radius, }: SurfaceProps): import("react").JSX.Element;
//# sourceMappingURL=Surface.d.ts.map