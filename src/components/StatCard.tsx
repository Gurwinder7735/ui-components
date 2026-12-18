"use client";

import Box from "@mui/material/Box";
import MuiCard from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { alpha } from "@mui/material/styles";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Progress } from "./Progress";
import { Sparkline, type SparklineVariant } from "./Sparkline";
import type { ChartTone } from "./chartUtils";

export type StatChangeTone = "positive" | "negative" | "neutral";

export interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeTone?: StatChangeTone;
  helperText?: string;
  icon?: IconName | ReactNode;
  sparkline?: number[];
  sparklineLabels?: string[];
  sparklineVariant?: SparklineVariant;
  sparklineTone?: ChartTone;
  progress?: number;
  progressLabel?: string;
  footer?: ReactNode;
}

const changeColorMap: Record<StatChangeTone, string> = {
  positive: "success.main",
  negative: "error.main",
  neutral: "text.secondary",
};

const defaultSparklineToneMap: Record<StatChangeTone, ChartTone> = {
  positive: "success",
  negative: "error",
  neutral: "primary",
};

/**
 * Compact KPI metric display card with optional icon, sparkline, and target progress bar.
 */
export function StatCard({
  label,
  value,
  change,
  changeTone = "neutral",
  helperText,
  icon,
  sparkline,
  sparklineLabels,
  sparklineVariant = "area",
  sparklineTone,
  progress,
  progressLabel,
  footer,
}: StatCardProps) {
  const renderedIcon =
    typeof icon === "string" ? (
      <Icon name={icon as IconName} size="sm" tone="primary" />
    ) : (
      icon
    );

  const progressTone =
    changeTone === "negative"
      ? "error"
      : changeTone === "positive"
        ? "success"
        : "primary";

  return (
    <MuiCard elevation={0}>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontWeight: 500 }}
          >
            {label}
          </Typography>
          {renderedIcon ? (
            <Box
              sx={(theme) => ({
                width: 32,
                height: 32,
                borderRadius: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: alpha(theme.palette.primary.main, 0.1),
                flexShrink: 0,
              })}
            >
              {renderedIcon}
            </Box>
          ) : null}
        </Box>

        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5, flexWrap: "wrap" }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
          >
            {value}
          </Typography>
          {change ? (
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                fontVariantNumeric: "tabular-nums",
                color: changeColorMap[changeTone],
              }}
            >
              {change}
            </Typography>
          ) : null}
        </Box>

        {helperText ? (
          <Typography variant="caption" color="text.secondary">
            {helperText}
          </Typography>
        ) : null}

        {sparkline && sparkline.length > 0 ? (
          <Box sx={{ mt: 0.5 }}>
            <Sparkline
              data={sparkline}
              labels={sparklineLabels}
              variant={sparklineVariant}
              tone={sparklineTone ?? defaultSparklineToneMap[changeTone]}
              height={40}
              ariaLabel={`${label} trend`}
            />
          </Box>
        ) : null}

        {progress !== undefined ? (
          <Box sx={{ mt: 0.5 }}>
            <Progress
              value={progress}
              label={progressLabel}
              showValue
              tone={progressTone}
            />
          </Box>
        ) : null}

        {footer ? (
          <Box
            sx={{
              pt: 1,
              mt: 0.25,
              borderTop: 1,
              borderColor: "divider",
            }}
          >
            {footer}
          </Box>
        ) : null}
      </CardContent>
    </MuiCard>
  );
}
