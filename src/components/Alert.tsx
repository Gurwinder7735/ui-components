"use client";

import MuiAlert from "@mui/material/Alert";
import AlertTitle from "@mui/material/AlertTitle";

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
export function Alert({
  title,
  message,
  tone = "info",
  onClose,
}: AlertProps) {
  return (
    <MuiAlert severity={tone} onClose={onClose} variant="outlined">
      {title ? <AlertTitle>{title}</AlertTitle> : null}
      {message}
    </MuiAlert>
  );
}
