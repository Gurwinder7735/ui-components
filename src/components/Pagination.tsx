"use client";

import MuiPagination from "@mui/material/Pagination";

export type PaginationSize = "sm" | "md";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  size?: PaginationSize;
}

/**
 * Page switcher backed by MUI Pagination.
 */
export function Pagination({
  page,
  totalPages,
  onChange,
  size = "md",
}: PaginationProps) {
  return (
    <MuiPagination
      page={page}
      count={totalPages}
      onChange={(_event, nextPage) => onChange(nextPage)}
      size={size === "sm" ? "small" : "medium"}
      color="primary"
      shape="rounded"
    />
  );
}
