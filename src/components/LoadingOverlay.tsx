"use client";

import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import { alpha } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export interface LoadingOverlayProps {
  loading: boolean;
  label?: string;
  description?: string;
  fullScreen?: boolean;
  blur?: boolean;
  children?: ReactNode;
}

/**
 * Translucent blocking overlay loader for containers or full-screen operations.
 */
export function LoadingOverlay({
  loading,
  label = "Loading...",
  description,
  fullScreen = false,
  blur = true,
  children,
}: LoadingOverlayProps) {
  const loaderContent = (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 1.25,
        px: 3,
        py: 2.5,
        borderRadius: 2.5,
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        boxShadow: 3,
      }}
    >
      <CircularProgress size={32} color="primary" />
      {label ? (
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {label}
        </Typography>
      ) : null}
      {description ? (
        <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 260 }}>
          {description}
        </Typography>
      ) : null}
    </Box>
  );

  if (fullScreen) {
    return (
      <>
        {children}
        <Backdrop
          open={loading}
          sx={{
            zIndex: 1500,
            backdropFilter: blur ? "blur(3px)" : undefined,
          }}
        >
          {loaderContent}
        </Backdrop>
      </>
    );
  }

  return (
    <Box sx={{ position: "relative" }}>
      {children}
      {loading ? (
        <Box
          sx={(theme) => ({
            position: "absolute",
            inset: 0,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: alpha(theme.palette.background.paper, 0.72),
            backdropFilter: blur ? "blur(2px)" : undefined,
            borderRadius: "inherit",
          })}
        >
          {loaderContent}
        </Box>
      ) : null}
    </Box>
  );
}
