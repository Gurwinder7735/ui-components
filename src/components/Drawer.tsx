"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import MuiDrawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { ClearIcon } from "./icons";

export type DrawerAnchor = "left" | "right";
export type DrawerWidth = "sm" | "md" | "lg";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  anchor?: DrawerAnchor;
  width?: DrawerWidth;
  actions?: ReactNode;
  children: ReactNode;
}

const widthMap: Record<DrawerWidth, number> = {
  sm: 320,
  md: 420,
  lg: 560,
};

/**
 * Slide-out panel for navigation menus, filters, or detail views.
 */
export function Drawer({
  open,
  onClose,
  title,
  anchor = "right",
  width = "md",
  actions,
  children,
}: DrawerProps) {
  return (
    <MuiDrawer anchor={anchor} open={open} onClose={onClose}>
      <Box
        sx={{
          width: { xs: "100vw", sm: widthMap[width] },
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {title ?? ""}
          </Typography>
          <IconButton aria-label="Close drawer" onClick={onClose} size="small">
            <ClearIcon />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 2.5, flex: 1, overflowY: "auto" }}>{children}</Box>
        {actions ? (
          <>
            <Divider />
            <Box
              sx={{
                px: 2.5,
                py: 2,
                display: "flex",
                justifyContent: "flex-end",
                gap: 1,
              }}
            >
              {actions}
            </Box>
          </>
        ) : null}
      </Box>
    </MuiDrawer>
  );
}
