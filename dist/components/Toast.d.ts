export type ToastTone = "info" | "success" | "warning" | "error";
export type ToastVariant = "filled" | "outlined" | "standard";
export type ToastPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left" | "top-center" | "bottom-center";
export interface ToastProps {
    open: boolean;
    message: string;
    title?: string;
    tone?: ToastTone;
    variant?: ToastVariant;
    position?: ToastPosition;
    durationMs?: number;
    onClose: () => void;
    actionLabel?: string;
    onAction?: () => void;
}
/**
 * Floating notification banner backed by MUI Snackbar and Alert.
 */
export declare function Toast({ open, message, title, tone, variant, position, durationMs, onClose, actionLabel, onAction, }: ToastProps): import("react").JSX.Element;
//# sourceMappingURL=Toast.d.ts.map