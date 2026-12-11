"use client";

import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { Button } from "./Button";
import { ClearIcon } from "./icons";

export type BannerTone = "primary" | "info" | "warning";

export interface BannerProps {
  message: string;
  tone?: BannerTone;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

const bgcolorMap: Record<BannerTone, string> = {
  primary: "primary.main",
  info: "info.main",
  warning: "warning.main",
};

/**
 * Full-width top announcement bar for promotions or system notices.
 */
export function Banner({
  message,
  tone = "primary",
  actionLabel,
  onAction,
  onDismiss,
}: BannerProps) {
  return (
    <Box
      sx={{
        bgcolor: bgcolorMap[tone],
        color: "#FFFFFF",
        px: 2.5,
        py: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        position: "relative",
      }}
    >
      <Typography variant="body2" component="span" sx={{ color: "inherit", fontWeight: 500 }}>
        {message}
      </Typography>
      {actionLabel && onAction ? (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
      {onDismiss ? (
        <IconButton
          aria-label="Dismiss announcement"
          onClick={onDismiss}
          size="small"
          sx={{ color: "inherit", position: "absolute", right: 8 }}
        >
          <ClearIcon />
        </IconButton>
      ) : null}
    </Box>
  );
}
