"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import Paper from "@mui/material/Paper";
import { alpha } from "@mui/material/styles";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { tokens } from "../tokens";
import { Button } from "./Button";
import { Icon, type IconName } from "./Icon";

export type ErrorStateVariant =
  | "generic"
  | "network"
  | "server"
  | "not-found"
  | "forbidden";

export interface ErrorStateLabels {
  /** Heading shown above technical details. */
  detailsTitle: string;
  /** Toggle label when details are collapsed. */
  showDetails: string;
  /** Toggle label when details are expanded. */
  hideDetails: string;
  /** Copy button label. */
  copy: string;
  /** Copy confirmation label. */
  copied: string;
  /** Prefix rendered before the error code, e.g. `Error 500`. */
  errorCodePrefix: string;
}

export const defaultErrorStateLabels: ErrorStateLabels = {
  detailsTitle: "Technical Diagnostics",
  showDetails: "Show technical details",
  hideDetails: "Hide technical details",
  copy: "Copy",
  copied: "Copied",
  errorCodePrefix: "Error",
};

export interface ErrorStateProps {
  variant?: ErrorStateVariant;
  title?: string;
  message?: string;
  errorCode?: string | number;
  technicalDetails?: string;
  retryLabel?: string;
  onRetry?: () => void;
  retrying?: boolean;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  compact?: boolean;
  /** Override built-in UI chrome labels (localisation). */
  labels?: Partial<ErrorStateLabels>;
  /** Override default preset title/message copy per variant (localisation). */
  presetOverrides?: Partial<
    Record<ErrorStateVariant, { title?: string; message?: string }>
  >;
}

const presetByVariant: Record<
  ErrorStateVariant,
  { icon: IconName; title: string; message: string }
> = {
  generic: {
    icon: "error",
    title: "Something went wrong",
    message:
      "We encountered an unexpected issue while loading this section. Please try again.",
  },
  network: {
    icon: "warning",
    title: "Connection unavailable",
    message:
      "Unable to reach the server. Check your internet connection and retry.",
  },
  server: {
    icon: "error",
    title: "Service temporarily unavailable",
    message:
      "Our servers ran into a temporary error. Please wait a moment and try again.",
  },
  "not-found": {
    icon: "search",
    title: "Resource not found",
    message:
      "The item or page you requested could not be found or may have been moved.",
  },
  forbidden: {
    icon: "lock",
    title: "Access restricted",
    message:
      "You do not have permission to view or modify this resource.",
  },
};

/**
 * Resiliency fallback for API, network, permission, and technical runtime errors.
 */
export function ErrorState({
  variant = "generic",
  title,
  message,
  errorCode,
  technicalDetails,
  retryLabel = "Try Again",
  onRetry,
  retrying = false,
  secondaryActionLabel,
  onSecondaryAction,
  compact = false,
  labels,
  presetOverrides,
}: ErrorStateProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const mergedLabels = { ...defaultErrorStateLabels, ...labels };
  const basePreset = presetByVariant[variant];
  const preset = {
    icon: basePreset.icon,
    title: presetOverrides?.[variant]?.title ?? basePreset.title,
    message: presetOverrides?.[variant]?.message ?? basePreset.message,
  };

  async function handleCopyDetails() {
    if (!technicalDetails) return;
    try {
      await navigator.clipboard.writeText(technicalDetails);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  }

  return (
    <Paper
      variant={compact ? "elevation" : "outlined"}
      elevation={0}
      sx={{
        p: compact ? 3 : 5,
        borderRadius: 2.5,
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1.5,
        bgcolor: compact ? "transparent" : "background.paper",
      }}
    >
      <Box
        sx={(theme) => ({
          width: 52,
          height: 52,
          borderRadius: "50%",
          bgcolor: alpha(theme.palette.error.main, 0.1),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        })}
      >
        <Icon name={preset.icon} size="lg" tone="error" />
      </Box>

      {errorCode !== undefined ? (
        <Chip
          label={`${mergedLabels.errorCodePrefix} ${errorCode}`}
          size="small"
          color="error"
          variant="outlined"
        />
      ) : null}

      <Typography variant="h6" sx={{ fontWeight: 600 }}>
        {title ?? preset.title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 460 }}>
        {message ?? preset.message}
      </Typography>

      {(onRetry || (secondaryActionLabel && onSecondaryAction) || technicalDetails) ? (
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
          {onRetry ? (
            <Button
              variant="primary"
              size="sm"
              loading={retrying}
              onClick={onRetry}
            >
              {retryLabel}
            </Button>
          ) : null}
          {secondaryActionLabel && onSecondaryAction ? (
            <Button
              variant="outlined"
              size="sm"
              onClick={onSecondaryAction}
            >
              {secondaryActionLabel}
            </Button>
          ) : null}
          {technicalDetails ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setDetailsOpen((prev) => !prev)}
            >
              {detailsOpen ? mergedLabels.hideDetails : mergedLabels.showDetails}
            </Button>
          ) : null}
        </Box>
      ) : null}

      {technicalDetails ? (
        <Collapse in={detailsOpen} sx={{ width: "100%", maxWidth: 640 }}>
          <Box
            sx={{
              mt: 1.5,
              border: 1,
              borderColor: "divider",
              borderRadius: 2,
              textAlign: "left",
              overflow: "hidden",
              bgcolor: "action.hover",
            }}
          >
            <Box
              sx={{
                px: 1.5,
                py: 0.75,
                borderBottom: 1,
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                {mergedLabels.detailsTitle}
              </Typography>
              <Button variant="ghost" size="sm" onClick={handleCopyDetails}>
                {copied ? mergedLabels.copied : mergedLabels.copy}
              </Button>
            </Box>
            <Box
              component="pre"
              sx={{
                m: 0,
                p: 1.5,
                overflowX: "auto",
                fontFamily: tokens.typography.fontFamily.mono,
                fontSize: "0.75rem",
                lineHeight: 1.55,
              }}
            >
              {technicalDetails}
            </Box>
          </Box>
        </Collapse>
      ) : null}
    </Paper>
  );
}
