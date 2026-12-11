import type { ReactNode } from "react";
export type IconButtonVariant = "ghost" | "outlined" | "primary" | "danger";
export type IconButtonSize = "sm" | "md" | "lg";
export interface IconButtonProps {
    label: string;
    icon: ReactNode;
    variant?: IconButtonVariant;
    size?: IconButtonSize;
    disabled?: boolean;
    onClick?: () => void;
}
/**
 * Accessible icon-only button with minimal variant and size props.
 */
export declare function IconButton({ label, icon, variant, size, disabled, onClick, }: IconButtonProps): import("react").JSX.Element;
//# sourceMappingURL=IconButton.d.ts.map