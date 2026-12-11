export type BannerTone = "primary" | "info" | "warning";
export interface BannerProps {
    message: string;
    tone?: BannerTone;
    actionLabel?: string;
    onAction?: () => void;
    onDismiss?: () => void;
}
/**
 * Full-width top announcement bar for promotions or system notices.
 */
export declare function Banner({ message, tone, actionLabel, onAction, onDismiss, }: BannerProps): import("react").JSX.Element;
//# sourceMappingURL=Banner.d.ts.map