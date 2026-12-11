import type { ReactNode } from "react";
export type ModalSize = "sm" | "md" | "lg";
export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    size?: ModalSize;
    actions?: ReactNode;
    children: ReactNode;
}
/**
 * Accessible dialog overlay backed by MUI Dialog.
 */
export declare function Modal({ open, onClose, title, description, size, actions, children, }: ModalProps): import("react").JSX.Element;
//# sourceMappingURL=Modal.d.ts.map