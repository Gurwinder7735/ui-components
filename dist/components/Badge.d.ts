export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "error" | "info";
export type BadgeVariant = "soft" | "solid" | "outlined";
export type BadgeSize = "sm" | "md";
export interface BadgeProps {
    label: string;
    tone?: BadgeTone;
    variant?: BadgeVariant;
    size?: BadgeSize;
}
/**
 * Compact status pill backed by MUI Chip.
 */
export declare function Badge({ label, tone, variant, size, }: BadgeProps): import("react").JSX.Element;
//# sourceMappingURL=Badge.d.ts.map