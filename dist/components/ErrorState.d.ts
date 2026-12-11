export type ErrorStateVariant = "generic" | "network" | "server" | "not-found" | "forbidden";
export interface ErrorStateProps {
    variant?: ErrorStateVariant;
    title?: string;
    message?: string;
    errorCode?: string | number;
    technicalDetails?: string;
    retryLabel?: string;
    onRetry?: () => void;
    retrying?: boolean;
    secondaryActionLabel?: string;
    onSecondaryAction?: () => void;
    compact?: boolean;
}
/**
 * Resiliency fallback for API, network, permission, and technical runtime errors.
 */
export declare function ErrorState({ variant, title, message, errorCode, technicalDetails, retryLabel, onRetry, retrying, secondaryActionLabel, onSecondaryAction, compact, }: ErrorStateProps): import("react").JSX.Element;
//# sourceMappingURL=ErrorState.d.ts.map