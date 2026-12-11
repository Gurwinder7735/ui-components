import type { ReactNode } from "react";
export type CardPadding = "sm" | "md" | "lg";
export interface CardProps {
    title?: string;
    subtitle?: string;
    description?: string;
    elevated?: boolean;
    padding?: CardPadding;
    actions?: ReactNode;
    children?: ReactNode;
}
/**
 * Minimal-prop surface container backed by MUI Card and theme tokens.
 */
export declare function Card({ title, subtitle, description, elevated, padding, actions, children, }: CardProps): import("react").JSX.Element;
//# sourceMappingURL=Card.d.ts.map