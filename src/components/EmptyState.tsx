"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { Button } from "./Button";
import { Icon, type IconName } from "./Icon";

export interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  icon?: IconName | ReactNode;
  compact?: boolean;
}

/**
 * Centered placeholder shown when a list, table, or page has no content.
 */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  icon = "inventory",
  compact = false,
}: EmptyStateProps) {
  const renderedIcon =
    typeof icon === "string" ? (
      <Icon name={icon as IconName} size="lg" tone="primary" />
    ) : (
      icon
    );

  return (
    <Box
      sx={{
        border: compact ? 0 : 1,
        borderColor: "divider",
        borderStyle: compact ? "none" : "dashed",
        borderRadius: 2.5,
        px: compact ? 2 : 4,
        py: compact ? 4 : 6,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1.5,
      }}
    >
      {renderedIcon ? (
        <Box
          sx={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            bgcolor: "action.hover",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 0.5,
          }}
        >
          {renderedIcon}
        </Box>
      ) : null}

      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        {title}
      </Typography>

      {description ? (
        <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420 }}>
          {description}
        </Typography>
      ) : null}

      {(actionLabel && onAction) ||
      (secondaryActionLabel && onSecondaryAction) ? (
        <Box
          sx={{
            mt: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
            flexWrap: "wrap",
          }}
        >
          {secondaryActionLabel && onSecondaryAction ? (
            <Button
              variant="outlined"
              size="sm"
              onClick={onSecondaryAction}
            >
              {secondaryActionLabel}
            </Button>
          ) : null}
          {actionLabel && onAction ? (
            <Button variant="primary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          ) : null}
        </Box>
      ) : null}
    </Box>
  );
}
