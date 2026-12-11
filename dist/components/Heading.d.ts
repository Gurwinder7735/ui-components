import type { ReactNode } from "react";
import type { HeadingVariant } from "../tokens";
import { type TextAlign } from "./Text";
export type HeadingTone = "default" | "muted" | "primary";
export type HeadingElement = "h1" | "h2" | "h3" | "h4";
export interface HeadingProps {
    children: ReactNode;
    variant?: HeadingVariant;
    tone?: HeadingTone;
    align?: TextAlign;
    as?: HeadingElement;
}
/**
 * Semantic heading component constrained to display and heading variants.
 */
export declare function Heading({ children, variant, tone, align, as, }: HeadingProps): import("react").JSX.Element;
//# sourceMappingURL=Heading.d.ts.map