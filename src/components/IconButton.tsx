"use client";

import MuiIconButton from "@mui/material/IconButton";
import type { ReactNode } from "react";

export type IconButtonVariant = "ghost" | "outlined" | "primary" | "danger";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps {
  label: string;
  icon: ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  onClick?: () => void;
}

const sizeMap: Record<IconButtonSize, "small" | "medium" | "large"> = {
  sm: "small",
  md: "medium",
  lg: "large",
};

/**
 * Accessible icon-only button with minimal variant and size props.
 */
export function IconButton({
  label,
  icon,
  variant = "ghost",
  size = "md",
  disabled = false,
  onClick,
}: IconButtonProps) {
  return (
    <MuiIconButton
      aria-label={label}
      size={sizeMap[size]}
      disabled={disabled}
      onClick={onClick}
      sx={(theme) => ({
        borderRadius: 2,
        ...(variant === "outlined"
          ? theme.surfaceStyle === "neumorphic" && theme.neumorphic
            ? {
                bgcolor: theme.neumorphic.surface,
                border: `1px solid ${theme.neumorphic.border}`,
                boxShadow: theme.neumorphic.raisedSm,
              }
            : theme.surfaceStyle === "clay" && theme.clay
              ? {
                  bgcolor: theme.clay.surface,
                  border: `1px solid ${theme.clay.border}`,
                  boxShadow: theme.clay.claySm,
                  borderRadius: 999,
                }
              : (theme.surfaceStyle === "glass" && theme.glass) ||
                (theme.surfaceStyle === "liquid-glass" && theme.liquidGlass)
              ? (() => {
                  const t =
                    theme.surfaceStyle === "liquid-glass"
                      ? theme.liquidGlass!
                      : theme.glass!;
                  return {
                    bgcolor: t.surfaceSubtle,
                    backgroundImage:
                      theme.surfaceStyle === "liquid-glass"
                        ? theme.liquidGlass?.sheen
                        : undefined,
                    backdropFilter: t.blur,
                    WebkitBackdropFilter: t.blur,
                    border: `1px solid ${t.border}`,
                    boxShadow: t.shadowSm,
                  };
                })()
              : { border: 1, borderColor: "divider" }
          : variant === "primary"
            ? {
                bgcolor: "primary.main",
                color: "primary.contrastText",
                "&:hover": { bgcolor: "primary.dark" },
              }
            : variant === "danger"
              ? {
                  bgcolor: "error.main",
                  color: "#FFFFFF",
                  "&:hover": { bgcolor: "error.dark" },
                }
              : undefined),
      })}
    >
      {icon}
    </MuiIconButton>
  );
}
