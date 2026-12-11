"use client";

import MuiTooltip from "@mui/material/Tooltip";
import type { ReactElement } from "react";

export type TooltipPlacement = "top" | "bottom" | "left" | "right";

export interface TooltipProps {
  content: string;
  placement?: TooltipPlacement;
  children: ReactElement;
}

/**
 * Hover and focus hint label backed by MUI Tooltip.
 */
export function Tooltip({
  content,
  placement = "top",
  children,
}: TooltipProps) {
  return (
    <MuiTooltip title={content} placement={placement} arrow>
      {children}
    </MuiTooltip>
  );
}
