export type AlertTone = "info" | "success" | "warning" | "error";
export interface AlertProps {
    title?: string;
    message: string;
    tone?: AlertTone;
    onClose?: () => void;
}
/**
 * Contextual feedback banner backed by MUI Alert.
 */
export declare function Alert({ title, message, tone, onClose, }: AlertProps): import("react").JSX.Element;
//# sourceMappingURL=Alert.d.ts.map