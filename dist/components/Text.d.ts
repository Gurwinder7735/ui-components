import type { ReactNode } from "react";
import { type TextVariant } from "../tokens";
export type TextTone = "default" | "muted" | "primary" | "secondary" | "success" | "warning" | "error";
export type TextAlign = "left" | "center" | "right";
export type TextElement = "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "code";
export interface TextProps {
    children: ReactNode;
    variant?: TextVariant;
    tone?: TextTone;
    align?: TextAlign;
    truncate?: boolean;
    as?: TextElement;
}
/**
 * Encapsulated typography primitive driven strictly by design-system variants.
 */
export declare function Text({ children, variant, tone, align, truncate, as, }: TextProps): import("react").JSX.Element;
//# sourceMappingURL=Text.d.ts.map