"use client";

import MuiAlert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";
import MuiButton from "@mui/material/Button";
import Snackbar, { type SnackbarOrigin } from "@mui/material/Snackbar";

export type ToastTone = "info" | "success" | "warning" | "error";
export type ToastVariant = "filled" | "outlined" | "standard";
export type ToastPosition =
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-center";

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

const originMap: Record<ToastPosition, SnackbarOrigin> = {
  "bottom-right": { vertical: "bottom", horizontal: "right" },
  "bottom-left": { vertical: "bottom", horizontal: "left" },
  "top-right": { vertical: "top", horizontal: "right" },
  "top-left": { vertical: "top", horizontal: "left" },
  "top-center": { vertical: "top", horizontal: "center" },
  "bottom-center": { vertical: "bottom", horizontal: "center" },
};

/**
 * Floating notification banner backed by MUI Snackbar and Alert.
 */
export function Toast({
  open,
  message,
  title,
  tone = "info",
  variant = "filled",
  position = "bottom-right",
  durationMs = 4000,
  onClose,
  actionLabel,
  onAction,
}: ToastProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={durationMs}
      onClose={(_event, reason) => {
        if (reason === "clickaway") return;
        onClose();
      }}
      anchorOrigin={originMap[position]}
    >
      <MuiAlert
        severity={tone}
        variant={variant}
        onClose={onClose}
        sx={{ minWidth: 280, boxShadow: 3 }}
        action={
          actionLabel && onAction ? (
            <MuiButton color="inherit" size="small" onClick={onAction}>
              {actionLabel}
            </MuiButton>
          ) : undefined
        }
      >
        {title ? <AlertTitle>{title}</AlertTitle> : null}
        {message}
      </MuiAlert>
    </Snackbar>
  );
}
