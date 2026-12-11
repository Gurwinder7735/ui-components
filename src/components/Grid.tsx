"use client";

import Box from "@mui/material/Box";
import type { ReactNode } from "react";

export type GridColumns = 1 | 2 | 3 | 4;
export type GridGap = "sm" | "md" | "lg";

export interface GridProps {
  children: ReactNode;
  columns?: GridColumns;
  gap?: GridGap;
}

const gapMap: Record<GridGap, number> = {
  sm: 1.5,
  md: 2.5,
  lg: 4,
};

/**
 * Responsive multi-column grid layout.
 */
export function Grid({ children, columns = 3, gap = "md" }: GridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: gapMap[gap],
        gridTemplateColumns: {
          xs: "1fr",
          sm: columns >= 2 ? "repeat(2, minmax(0, 1fr))" : "1fr",
          md: `repeat(${columns}, minmax(0, 1fr))`,
        },
      }}
    >
      {children}
    </Box>
  );
}
