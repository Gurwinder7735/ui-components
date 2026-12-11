"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export interface KeyValueItem {
  label: string;
  value: ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  columns?: 1 | 2;
  divided?: boolean;
}

/**
 * Structured label-value summary list for detail pages, profiles, and orders.
 */
export function KeyValueList({
  items,
  columns = 1,
  divided = true,
}: KeyValueListProps) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: columns === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr",
          },
        }}
      >
        {items.map((item, idx) => (
          <Box
            key={`${item.label}-${idx}`}
            sx={{
              p: 2,
              display: "flex",
              flexDirection: columns === 2 ? "column" : { xs: "column", sm: "row" },
              justifyContent: "space-between",
              gap: 0.75,
              borderBottom:
                divided && idx < items.length - (columns === 2 ? 2 : 1) ? 1 : 0,
              borderColor: "divider",
            }}
          >
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              {item.label}
            </Typography>
            <Typography variant="body2" component="div" sx={{ fontWeight: 600 }}>
              {item.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
