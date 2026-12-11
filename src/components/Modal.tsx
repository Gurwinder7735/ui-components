"use client";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Typography from "@mui/material/Typography";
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
export function Modal({
  open,
  onClose,
  title,
  description,
  size = "sm",
  actions,
  children,
}: ModalProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth={size} fullWidth>
      {title ? <DialogTitle>{title}</DialogTitle> : null}
      <DialogContent dividers={Boolean(title)}>
        {description ? (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {description}
          </Typography>
        ) : null}
        {children}
      </DialogContent>
      {actions ? <DialogActions>{actions}</DialogActions> : null}
    </Dialog>
  );
}
