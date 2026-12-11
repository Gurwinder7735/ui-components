"use client";

import MuiContainer from "@mui/material/Container";
import type { ReactNode } from "react";

export type ContainerSize = "sm" | "md" | "lg" | "xl";
export type ContainerPadding = "none" | "sm" | "md" | "lg";

export interface ContainerProps {
  children: ReactNode;
  maxWidth?: ContainerSize;
  padding?: ContainerPadding;
}

const paddingMap: Record<ContainerPadding, number> = {
  none: 0,
  sm: 2,
  md: 4,
  lg: 6,
};

/**
 * Centered page-width layout container.
 */
export function Container({
  children,
  maxWidth = "lg",
  padding = "md",
}: ContainerProps) {
  return (
    <MuiContainer maxWidth={maxWidth} sx={{ py: paddingMap[padding] }}>
      {children}
    </MuiContainer>
  );
}
