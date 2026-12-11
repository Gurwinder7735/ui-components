"use client";

import MuiAlert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import Box from "@mui/material/Box";
import MuiButton from "@mui/material/Button";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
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

interface ToastRecord extends ToastOptions {
  id: string;
}

export interface ToastContextValue {
  show: (options: ToastOptions) => string;
  info: (
    message: string,
    options?: Omit<ToastOptions, "message" | "tone">,
  ) => string;
  success: (
    message: string,
    options?: Omit<ToastOptions, "message" | "tone">,
  ) => string;
  warning: (
    message: string,
    options?: Omit<ToastOptions, "message" | "tone">,
  ) => string;
  error: (
    message: string,
    options?: Omit<ToastOptions, "message" | "tone">,
  ) => string;
  dismiss: (id: string) => void;
  clearAll: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  position?: ToastPosition;
  maxToasts?: number;
}

const positionStyles: Record<ToastPosition, Record<string, string | number>> = {
  "bottom-right": { bottom: 20, right: 20 },
  "bottom-left": { bottom: 20, left: 20 },
  "top-right": { top: 20, right: 20 },
  "top-left": { top: 20, left: 20 },
  "top-center": { top: 20, left: "50%", transform: "translateX(-50%)" },
  "bottom-center": { bottom: 20, left: "50%", transform: "translateX(-50%)" },
};

/**
 * Provides imperative toast notifications via useToast() across the app.
 */
export function ToastProvider({
  children,
  position = "bottom-right",
  maxToasts = 4,
}: ToastProviderProps) {
  const parentContext = useContext(ToastContext);
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current.clear();
    setToasts([]);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const show = useCallback(
    (options: ToastOptions) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const durationMs = options.durationMs ?? 4000;

      setToasts((prev) => {
        const next = [...prev, { ...options, id }];
        return next.slice(-maxToasts);
      });

      if (durationMs > 0) {
        const timer = setTimeout(() => dismiss(id), durationMs);
        timersRef.current.set(id, timer);
      }
      return id;
    },
    [dismiss, maxToasts],
  );

  const api = useMemo<ToastContextValue>(
    () => ({
      show,
      info: (message, options) => show({ ...options, message, tone: "info" }),
      success: (message, options) =>
        show({ ...options, message, tone: "success" }),
      warning: (message, options) =>
        show({ ...options, message, tone: "warning" }),
      error: (message, options) => show({ ...options, message, tone: "error" }),
      dismiss,
      clearAll,
    }),
    [show, dismiss, clearAll],
  );

  if (parentContext) {
    return <>{children}</>;
  }

  return (
    <ToastContext.Provider value={api}>
      {children}
      {toasts.length > 0 ? (
        <Box
          aria-live="polite"
          sx={{
            position: "fixed",
            zIndex: 1400,
            display: "flex",
            flexDirection: "column",
            gap: 1.25,
            width: { xs: "calc(100vw - 32px)", sm: 360 },
            ...positionStyles[position],
          }}
        >
          {toasts.map((item) => (
            <MuiAlert
              key={item.id}
              severity={item.tone ?? "info"}
              variant={item.variant ?? "filled"}
              onClose={() => dismiss(item.id)}
              sx={{ boxShadow: 4 }}
              action={
                item.actionLabel && item.onAction ? (
                  <MuiButton
                    color="inherit"
                    size="small"
                    onClick={() => {
                      item.onAction?.();
                      dismiss(item.id);
                    }}
                  >
                    {item.actionLabel}
                  </MuiButton>
                ) : undefined
              }
            >
              {item.title ? <AlertTitle>{item.title}</AlertTitle> : null}
              {item.message}
            </MuiAlert>
          ))}
        </Box>
      ) : null}
    </ToastContext.Provider>
  );
}

/**
 * Hook for triggering imperative toast messages from any client component.
 */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside ThemeProvider or ToastProvider.");
  }
  return ctx;
}
