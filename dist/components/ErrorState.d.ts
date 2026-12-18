export type ErrorStateVariant = "generic" | "network" | "server" | "not-found" | "forbidden";
export interface ErrorStateLabels {
    /** Heading shown above technical details. */
    detailsTitle: string;
    /** Toggle label when details are collapsed. */
    showDetails: string;
    /** Toggle label when details are expanded. */
    hideDetails: string;
    /** Copy button label. */
    copy: string;
    /** Copy confirmation label. */
    copied: string;
    /** Prefix rendered before the error code, e.g. `Error 500`. */
    errorCodePrefix: string;
}
export declare const defaultErrorStateLabels: ErrorStateLabels;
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
    /** Override built-in UI chrome labels (localisation). */
    labels?: Partial<ErrorStateLabels>;
    /** Override default preset title/message copy per variant (localisation). */
    presetOverrides?: Partial<Record<ErrorStateVariant, {
        title?: string;
        message?: string;
    }>>;
}
/**
 * Resiliency fallback for API, network, permission, and technical runtime errors.
 */
export declare function ErrorState({ variant, title, message, errorCode, technicalDetails, retryLabel, onRetry, retrying, secondaryActionLabel, onSecondaryAction, compact, labels, presetOverrides, }: ErrorStateProps): import("react").JSX.Element;
//# sourceMappingURL=ErrorState.d.ts.map