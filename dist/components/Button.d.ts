import type { ReactNode } from "react";
export type ButtonVariant = "primary" | "secondary" | "outlined" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export interface ButtonProps {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    loading?: boolean;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
}
/**
 * Minimal-prop button wrapper backed by MUI Button and project theme tokens.
 */
export declare function Button({ children, variant, size, fullWidth, loading, disabled, type, onClick, }: ButtonProps): import("react").JSX.Element;
//# sourceMappingURL=Button.d.ts.map