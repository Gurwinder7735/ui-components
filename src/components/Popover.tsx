"use client";

import Box from "@mui/material/Box";
import MuiPopover, { type PopoverOrigin } from "@mui/material/Popover";
import { useState, type ReactNode } from "react";

export type PopoverPlacement = "bottom-start" | "bottom" | "bottom-end" | "top";

export interface PopoverProps {
  trigger: ReactNode;
  children: ReactNode;
  placement?: PopoverPlacement;
}

const originMap: Record<
  PopoverPlacement,
  { anchor: PopoverOrigin; transform: PopoverOrigin }
> = {
  "bottom-start": {
    anchor: { vertical: "bottom", horizontal: "left" },
    transform: { vertical: "top", horizontal: "left" },
  },
  bottom: {
    anchor: { vertical: "bottom", horizontal: "center" },
    transform: { vertical: "top", horizontal: "center" },
  },
  "bottom-end": {
    anchor: { vertical: "bottom", horizontal: "right" },
    transform: { vertical: "top", horizontal: "right" },
  },
  top: {
    anchor: { vertical: "top", horizontal: "center" },
    transform: { vertical: "bottom", horizontal: "center" },
  },
};

/**
 * Click-triggered floating content panel backed by MUI Popover.
 */
export function Popover({
  trigger,
  children,
  placement = "bottom-start",
}: PopoverProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const origins = originMap[placement];

  return (
    <>
      <Box
        component="span"
        sx={{ display: "inline-flex" }}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        {trigger}
      </Box>
      <MuiPopover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={origins.anchor}
        transformOrigin={origins.transform}
      >
        <Box sx={{ p: 2, minWidth: 220 }}>{children}</Box>
      </MuiPopover>
    </>
  );
}
