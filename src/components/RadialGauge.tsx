"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { Gauge as MuiGauge, gaugeClasses } from "@mui/x-charts/Gauge";
import type { ReactNode } from "react";
import { ChartContainer } from "./ChartPrimitives";
import { resolveChartColor, type ChartTone } from "./chartUtils";

export type RadialGaugeVariant = "semi" | "ring";
export type RadialGaugeSize = "sm" | "md" | "lg";

export interface RadialGaugeProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  subtitle?: string;
  actions?: ReactNode;
  variant?: RadialGaugeVariant;
  size?: RadialGaugeSize;
  thickness?: number;
  tone?: ChartTone | "auto";
  valueFormatter?: (value: number) => string;
  showMinMax?: boolean;
  framed?: boolean;
}

const sizePxMap: Record<RadialGaugeSize, number> = {
  sm: 148,
  md: 188,
  lg: 228,
};

/**
 * Circular or semi-circular radial KPI meter backed by MUI X Gauge.
 */
export function RadialGauge({
  value,
  min = 0,
  max = 100,
  label,
  subtitle,
  actions,
  variant = "semi",
  size = "md",
  thickness = 14,
  tone = "auto",
  valueFormatter,
  showMinMax = false,
  framed = false,
}: RadialGaugeProps) {
  const theme = useTheme();
  const px = sizePxMap[size];
  const span = max - min || 1;
  const clamped = Math.max(min, Math.min(max, value));
  const ratio = (clamped - min) / span;

  const resolvedTone: ChartTone =
    tone === "auto"
      ? ratio >= 0.7
        ? "success"
        : ratio >= 0.4
          ? "warning"
          : "error"
      : tone;

  const activeColor = resolveChartColor(theme, { tone: resolvedTone });
  const trackColor =
    theme.palette.mode === "dark"
      ? alpha(theme.palette.common.white, 0.1)
      : alpha(theme.palette.common.black, 0.08);

  const isSemi = variant === "semi";
  const gaugeHeight = isSemi ? Math.round(px * 0.65) : px;
  const innerPct = Math.max(
    45,
    Math.min(88, 100 - Math.round((thickness / (px / 2)) * 100)),
  );

  const displayValue = valueFormatter
    ? valueFormatter(clamped)
    : max === 100 && min === 0
      ? `${Math.round(clamped)}%`
      : clamped.toLocaleString();

  const content = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <MuiGauge
        width={px}
        height={gaugeHeight}
        value={clamped}
        valueMin={min}
        valueMax={max}
        startAngle={isSemi ? -90 : 0}
        endAngle={isSemi ? 90 : 360}
        innerRadius={`${innerPct}%`}
        outerRadius="100%"
        cornerRadius="50%"
        text={displayValue}
        aria-label={label ? `${label}: ${displayValue}` : `Gauge: ${displayValue}`}
        sx={{
          [`& .${gaugeClasses.valueArc}`]: {
            fill: activeColor,
          },
          [`& .${gaugeClasses.referenceArc}`]: {
            fill: trackColor,
          },
          [`& .${gaugeClasses.valueText}`]: {
            fontSize: size === "sm" ? 20 : 28,
            fontWeight: 700,
            fill: theme.palette.text.primary,
            transform: isSemi ? "translate(0px, -6px)" : undefined,
          },
        }}
      />

      {!framed && label ? (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontWeight: 500, mt: 0.25 }}
        >
          {label}
        </Typography>
      ) : null}

      {showMinMax ? (
        <Box
          sx={{
            width: px - 16,
            display: "flex",
            justifyContent: "space-between",
            mt: 0.25,
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            {valueFormatter ? valueFormatter(min) : min}
          </Typography>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            {valueFormatter ? valueFormatter(max) : max}
          </Typography>
        </Box>
      ) : null}

      {!framed && subtitle ? (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      ) : null}
    </Box>
  );

  if (!framed) {
    return content;
  }

  return (
    <ChartContainer title={label} subtitle={subtitle} actions={actions} framed>
      {content}
    </ChartContainer>
  );
}
