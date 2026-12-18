"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import type { ReactNode } from "react";
import { EmptyState } from "./EmptyState";
import { tokens } from "../tokens";

export interface ChartLegendItem {
  id: string;
  label: string;
  color: string;
  hidden?: boolean;
  meta?: string;
}

export interface ChartContainerProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  framed?: boolean;
  loading?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  height?: number;
  children: ReactNode;
}

/**
 * Shared container shell providing consistent header, framing, loading skeleton, and empty state.
 */
export function ChartContainer({
  title,
  subtitle,
  actions,
  framed = true,
  loading = false,
  isEmpty = false,
  emptyMessage = "No chart data available.",
  height = 260,
  children,
}: ChartContainerProps) {
  const hasHeader = Boolean(title || subtitle || actions);

  const inner = (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, width: "100%" }}>
      {hasHeader ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            {title ? (
              <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                {title}
              </Typography>
            ) : null}
            {subtitle ? (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {actions ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexShrink: 0 }}>
              {actions}
            </Box>
          ) : null}
        </Box>
      ) : null}

      {loading ? (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Skeleton variant="rounded" animation="wave" width="100%" height={height} />
          <Box sx={{ display: "flex", gap: 2 }}>
            <Skeleton variant="text" animation="wave" width={84} height={18} />
            <Skeleton variant="text" animation="wave" width={84} height={18} />
            <Skeleton variant="text" animation="wave" width={84} height={18} />
          </Box>
        </Box>
      ) : isEmpty ? (
        <EmptyState
          title={emptyMessage}
          icon="chart"
          compact
        />
      ) : (
        children
      )}
    </Box>
  );

  if (!framed) {
    return inner;
  }

  return (
    <Card
      elevation={0}
      sx={(theme) => {
        if (theme.surfaceStyle === "neumorphic" && theme.neumorphic) {
          return { boxShadow: theme.neumorphic.raisedMd };
        }
        const translucent =
          theme.surfaceStyle === "liquid-glass"
            ? theme.liquidGlass
            : theme.surfaceStyle === "glass"
              ? theme.glass
              : undefined;
        if (translucent) {
          return {
            boxShadow: translucent.shadowMd,
            backdropFilter: translucent.blur,
            WebkitBackdropFilter: translucent.blur,
          };
        }
        if (theme.surfaceStyle === "clay" && theme.clay) {
          return {
            borderRadius: 4,
            boxShadow: theme.clay.clayMd,
          };
        }
        const shadows = theme.tokens?.spacing.shadows ?? tokens.spacing.shadows;
        return {
          boxShadow: shadows.sm,
        };
      }}
    >
      <CardContent sx={{ p: 3 }}>{inner}</CardContent>
    </Card>
  );
}

export interface ChartLegendProps {
  items: ChartLegendItem[];
  onToggle?: (id: string) => void;
  align?: "left" | "center" | "right";
  direction?: "row" | "column";
}

/**
 * Interactive legend supporting series visibility toggling and optional value metadata.
 */
export function ChartLegend({
  items,
  onToggle,
  align = "left",
  direction = "row",
}: ChartLegendProps) {
  if (items.length === 0) return null;

  const justifyMap = {
    left: "flex-start",
    center: "center",
    right: "flex-end",
  } as const;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: direction,
        flexWrap: direction === "row" ? "wrap" : "nowrap",
        justifyContent: direction === "row" ? justifyMap[align] : "flex-start",
        gap: direction === "row" ? 1.5 : 1,
      }}
    >
      {items.map((item) => {
        const interactive = Boolean(onToggle);
        return (
          <Box
            key={item.id}
            component={interactive ? "button" : "div"}
            type={interactive ? "button" : undefined}
            aria-pressed={interactive ? !item.hidden : undefined}
            onClick={interactive ? () => onToggle?.(item.id) : undefined}
            sx={(theme) => ({
              display: "inline-flex",
              alignItems: "center",
              justifyContent: direction === "column" ? "space-between" : "flex-start",
              gap: 1,
              border: 0,
              background: "transparent",
              padding: interactive ? "2px 6px" : 0,
              margin: interactive ? "-2px -6px" : 0,
              borderRadius: 1,
              cursor: interactive ? "pointer" : "default",
              opacity: item.hidden ? 0.42 : 1,
              color: "text.primary",
              fontFamily: "inherit",
              transition: "opacity 150ms ease, background-color 150ms ease",
              "&:hover": interactive
                ? {
                    bgcolor: alpha(theme.palette.text.primary, 0.05),
                  }
                : undefined,
            })}
          >
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.75, minWidth: 0 }}>
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: item.color,
                  flexShrink: 0,
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 500,
                  textDecoration: item.hidden ? "line-through" : "none",
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </Typography>
            </Box>
            {item.meta ? (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}
              >
                {item.meta}
              </Typography>
            ) : null}
          </Box>
        );
      })}
    </Box>
  );
}

export interface ChartTooltipRow {
  label: string;
  value: string;
  color: string;
}

export interface ChartTooltipProps {
  title?: string;
  rows: ChartTooltipRow[];
  x: number;
  y: number;
  containerWidth: number;
}

/**
 * Floating chart tooltip that flips horizontally when close to the right edge.
 */
export function ChartTooltip({
  title,
  rows,
  x,
  y,
  containerWidth,
}: ChartTooltipProps) {
  if (rows.length === 0) return null;

  const flipLeft = x > containerWidth * 0.65;

  return (
    <Paper
      elevation={3}
      sx={(theme) => ({
        position: "absolute",
        left: Math.max(8, Math.min(containerWidth - 8, x)),
        top: Math.max(8, y),
        transform: flipLeft ? "translate(-105%, -50%)" : "translate(12px, -50%)",
        pointerEvents: "none",
        zIndex: 10,
        px: 1.5,
        py: 1,
        minWidth: 132,
        borderRadius: 1.5,
        border: 1,
        borderColor: "divider",
        bgcolor:
          theme.palette.mode === "dark"
            ? alpha(theme.palette.background.paper, 0.96)
            : alpha(theme.palette.background.paper, 0.98),
        backdropFilter: "blur(6px)",
      })}
    >
      {title ? (
        <Typography
          variant="caption"
          sx={{
            display: "block",
            fontWeight: 600,
            color: "text.primary",
            mb: 0.5,
          }}
        >
          {title}
        </Typography>
      ) : null}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.35 }}>
        {rows.map((row, idx) => (
          <Box
            key={`${row.label}-${idx}`}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.75 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: row.color,
                  flexShrink: 0,
                }}
              />
              <Typography variant="caption" color="text.secondary">
                {row.label}
              </Typography>
            </Box>
            <Typography
              variant="caption"
              sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
            >
              {row.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
