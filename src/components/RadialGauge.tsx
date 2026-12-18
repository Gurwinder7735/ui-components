"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import type { ReactNode } from "react";
import { ChartContainer } from "./ChartPrimitives";
import {
  describeArcPath,
  resolveChartColor,
  type ChartTone,
} from "./chartUtils";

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
  sm: 140,
  md: 184,
  lg: 228,
};

/**
 * Circular or semi-circular radial KPI meter with smooth arc fill and semantic threshold coloring.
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
  const startAngle = isSemi ? -90 : 0;
  const totalAngle = isSemi ? 180 : 360;
  const endAngle = startAngle + totalAngle;
  const activeEndAngle = startAngle + ratio * totalAngle;

  const radius = px / 2 - thickness / 2 - 6;
  const cx = px / 2;
  const cy = isSemi ? px / 2 + 8 : px / 2;
  const svgHeight = isSemi ? Math.round(px * 0.62) : px;

  const trackPath = describeArcPath(cx, cy, radius, startAngle, endAngle);
  const activePath =
    ratio > 0.002
      ? describeArcPath(cx, cy, radius, startAngle, activeEndAngle)
      : "";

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
        userSelect: "none",
      }}
    >
      <Box sx={{ position: "relative", width: px, height: svgHeight }}>
        <svg
          width={px}
          height={svgHeight}
          viewBox={`0 0 ${px} ${svgHeight}`}
          role="img"
          aria-label={label ? `${label}: ${displayValue}` : `Gauge: ${displayValue}`}
          style={{ display: "block", overflow: "visible" }}
        >
          <path
            d={trackPath}
            fill="none"
            stroke={trackColor}
            strokeWidth={thickness}
            strokeLinecap="round"
          />
          {activePath ? (
            <path
              d={activePath}
              fill="none"
              stroke={activeColor}
              strokeWidth={thickness}
              strokeLinecap="round"
              style={{ transition: "all 250ms ease" }}
            />
          ) : null}
        </svg>

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: isSemi ? "flex-end" : "center",
            pb: isSemi ? 0.5 : 0,
            pointerEvents: "none",
          }}
        >
          <Typography
            variant={size === "sm" ? "h6" : "h4"}
            sx={{
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              lineHeight: 1.1,
            }}
          >
            {displayValue}
          </Typography>
          {!framed && label ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 500, mt: 0.25 }}
            >
              {label}
            </Typography>
          ) : null}
        </Box>
      </Box>

      {showMinMax ? (
        <Box
          sx={{
            width: px - 12,
            display: "flex",
            justifyContent: "space-between",
            mt: 0.5,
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
    <ChartContainer
      title={label}
      subtitle={subtitle}
      actions={actions}
      framed
    >
      {content}
    </ChartContainer>
  );
}
