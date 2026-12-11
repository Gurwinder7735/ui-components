"use client";

import MuiButton from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import type { ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outlined"
  | "ghost"
  | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
}

const variantMapping: Record<
  ButtonVariant,
  {
    variant: "contained" | "outlined" | "text";
    color: "primary" | "secondary" | "error";
  }
> = {
  primary: { variant: "contained", color: "primary" },
  secondary: { variant: "contained", color: "secondary" },
  outlined: { variant: "outlined", color: "primary" },
  ghost: { variant: "text", color: "primary" },
  danger: { variant: "contained", color: "error" },
};

const sizeMapping: Record<ButtonSize, "small" | "medium" | "large"> = {
  sm: "small",
  md: "medium",
  lg: "large",
};

/**
 * Minimal-prop button wrapper backed by MUI Button and project theme tokens.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  type = "button",
  onClick,
}: ButtonProps) {
  const muiProps = variantMapping[variant];

  return (
    <MuiButton
      type={type}
      variant={muiProps.variant}
      color={muiProps.color}
      size={sizeMapping[size]}
      fullWidth={fullWidth}
      disabled={disabled || loading}
      onClick={onClick}
      startIcon={
        loading ? <CircularProgress size={16} color="inherit" /> : undefined
      }
    >
      {children}
    </MuiButton>
  );
}
