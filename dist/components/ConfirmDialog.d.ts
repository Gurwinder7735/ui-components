export interface ConfirmDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    tone?: "primary" | "danger";
    loading?: boolean;
}
/**
 * Pre-wired confirmation dialog for destructive or important actions.
 */
export declare function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel, cancelLabel, tone, loading, }: ConfirmDialogProps): import("react").JSX.Element;
//# sourceMappingURL=ConfirmDialog.d.ts.map