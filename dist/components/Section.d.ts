import type { ReactNode } from "react";
export type SectionSurface = "default" | "subtle" | "paper";
export type SectionSpacing = "sm" | "md" | "lg";
export interface SectionProps {
    id?: string;
    children: ReactNode;
    surface?: SectionSurface;
    spacing?: SectionSpacing;
}
/**
 * Full-width page section with consistent vertical rhythm and surface tone.
 */
export declare function Section({ id, children, surface, spacing, }: SectionProps): import("react").JSX.Element;
//# sourceMappingURL=Section.d.ts.map