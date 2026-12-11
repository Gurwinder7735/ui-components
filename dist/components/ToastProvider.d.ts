import { type ReactNode } from "react";
import type { ToastPosition, ToastTone, ToastVariant } from "./Toast";
export interface ToastOptions {
    message: string;
    title?: string;
    tone?: ToastTone;
    variant?: ToastVariant;
    durationMs?: number;
    actionLabel?: string;
    onAction?: () => void;
}
export interface ToastContextValue {
    show: (options: ToastOptions) => string;
    info: (message: string, options?: Omit<ToastOptions, "message" | "tone">) => string;
    success: (message: string, options?: Omit<ToastOptions, "message" | "tone">) => string;
    warning: (message: string, options?: Omit<ToastOptions, "message" | "tone">) => string;
    error: (message: string, options?: Omit<ToastOptions, "message" | "tone">) => string;
    dismiss: (id: string) => void;
    clearAll: () => void;
}
export interface ToastProviderProps {
    children: ReactNode;
    position?: ToastPosition;
    maxToasts?: number;
}
/**
 * Provides imperative toast notifications via useToast() across the app.
 */
export declare function ToastProvider({ children, position, maxToasts, }: ToastProviderProps): import("react").JSX.Element;
/**
 * Hook for triggering imperative toast messages from any client component.
 */
export declare function useToast(): ToastContextValue;
//# sourceMappingURL=ToastProvider.d.ts.map