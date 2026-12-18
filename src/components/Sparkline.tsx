"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { useId, useRef, useState } from "react";
import {
  buildLinearPath,
  buildSmoothPath,
  formatTooltipValue,
  resolveChartColor,
  useContainerWidth,
  type ChartPoint,
  type ChartTone,
} from "./chartUtils";

export type SparklineVariant = "line" | "area" | "bar";
export type SparklineCurve = "smooth" | "linear";

export interface SparklineProps {
  data: number[];
  labels?: string[];
  variant?: SparklineVariant;
  curve?: SparklineCurve;
  tone?: ChartTone;
  color?: string;
  height?: number;
  width?: number | string;
  strokeWidth?: number;
  showEndDot?: boolean;
  showMinMax?: boolean;
  referenceValue?: number;
  valueFormatter?: (value: number) => string;
  interactive?: boolean;
  ariaLabel?: string;
}

/**
 * Compact inline trend visualization supporting line, area, and bar sparklines.
 */
export function Sparkline({
  data,
  labels,
  variant = "area",
  curve = "smooth",
  tone = "primary",
  color,
  height = 44,
  width = "100%",
  strokeWidth = 2,
  showEndDot = true,
  showMinMax = false,
  referenceValue,
  valueFormatter,
  interactive = true,
  ariaLabel = "Sparkline trend chart",
}: SparklineProps) {
  const theme = useTheme();
  const gradientId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const measuredWidth = useContainerWidth(containerRef, 180);
  const svgWidth = typeof width === "number" ? width : measuredWidth;
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const resolvedColor = resolveChartColor(theme, { tone, color });

  if (data.length === 0) {
    return (
      <Box
        sx={{
          width,
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "text.disabled",
          fontSize: 12,
        }}
      >
        —
      </Box>
    );
  }

  const padX = variant === "bar" ? 2 : 5;
  const padY = 5;
  const plotW = Math.max(1, svgWidth - padX * 2);
  const plotH = Math.max(1, height - padY * 2);

  const valuesForBounds =
    referenceValue !== undefined ? [...data, referenceValue] : data;
  const minVal =
    variant === "bar"
      ? Math.min(0, ...valuesForBounds)
      : Math.min(...valuesForBounds);
  const maxVal = Math.max(...valuesForBounds);
  const span = maxVal - minVal || 1;

  const toY = (val: number) =>
    padY + plotH - ((val - minVal) / span) * plotH;

  const points: ChartPoint[] = data.map((val, idx) => ({
    x:
      data.length === 1
        ? padX + plotW / 2
        : padX + (idx / (data.length - 1)) * plotW,
    y: toY(val),
  }));

  const linePath =
    curve === "smooth" ? buildSmoothPath(points) : buildLinearPath(points);

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${(padY + plotH).toFixed(2)} L ${points[0].x.toFixed(2)} ${(padY + plotH).toFixed(2)} Z`
      : "";

  let minIdx = 0;
  let maxIdx = 0;
  data.forEach((v, idx) => {
    if (v < data[minIdx]) minIdx = idx;
    if (v > data[maxIdx]) maxIdx = idx;
  });

  const handlePointerMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!interactive || data.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - padX;
    const ratio = Math.max(0, Math.min(1, relX / plotW));
    const idx =
      variant === "bar"
        ? Math.min(data.length - 1, Math.floor(ratio * data.length))
        : Math.round(ratio * (data.length - 1));
    setHoverIndex(idx);
  };

  const barStep = plotW / data.length;
  const barWidth = Math.max(2, barStep * 0.68);
  const baselineY = toY(Math.max(minVal, 0));

  const activePoint =
    hoverIndex !== null && hoverIndex >= 0 && hoverIndex < data.length
      ? variant === "bar"
        ? {
            x: padX + hoverIndex * barStep + barStep / 2,
            y: toY(data[hoverIndex]),
          }
        : points[hoverIndex]
      : null;

  return (
    <Box
      ref={containerRef}
      sx={{ position: "relative", width, height, userSelect: "none" }}
    >
      <svg
        width={svgWidth}
        height={height}
        viewBox={`0 0 ${svgWidth} ${height}`}
        role="img"
        aria-label={ariaLabel}
        style={{ display: "block", overflow: "visible" }}
        onMouseMove={handlePointerMove}
        onMouseLeave={() => setHoverIndex(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={resolvedColor} stopOpacity={0.28} />
            <stop offset="100%" stopColor={resolvedColor} stopOpacity={0.02} />
          </linearGradient>
        </defs>

        {referenceValue !== undefined ? (
          <line
            x1={padX}
            x2={padX + plotW}
            y1={toY(referenceValue)}
            y2={toY(referenceValue)}
            stroke={theme.palette.divider}
            strokeDasharray="3 3"
            strokeWidth={1}
          />
        ) : null}

        {variant === "bar" ? (
          data.map((val, idx) => {
            const x = padX + idx * barStep + (barStep - barWidth) / 2;
            const valY = toY(val);
            const barH = Math.max(2, Math.abs(baselineY - valY));
            const y = val >= 0 ? valY : baselineY;
            const isHovered = hoverIndex === idx;
            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width={barWidth}
                height={barH}
                rx={Math.min(3, barWidth / 2)}
                fill={resolvedColor}
                fillOpacity={
                  hoverIndex === null ? 0.85 : isHovered ? 1 : 0.35
                }
                style={{ transition: "fill-opacity 120ms ease" }}
              />
            );
          })
        ) : (
          <>
            {variant === "area" && areaPath ? (
              <path d={areaPath} fill={`url(#${gradientId})`} />
            ) : null}
            {linePath ? (
              <path
                d={linePath}
                fill="none"
                stroke={resolvedColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : null}
            {showMinMax && points.length > 2 ? (
              <>
                <circle
                  cx={points[minIdx].x}
                  cy={points[minIdx].y}
                  r={2.5}
                  fill={theme.palette.error.main}
                />
                <circle
                  cx={points[maxIdx].x}
                  cy={points[maxIdx].y}
                  r={2.5}
                  fill={theme.palette.success.main}
                />
              </>
            ) : null}
            {showEndDot && points.length > 0 && hoverIndex === null ? (
              <circle
                cx={points[points.length - 1].x}
                cy={points[points.length - 1].y}
                r={3}
                fill={resolvedColor}
                stroke={theme.palette.background.paper}
                strokeWidth={1.5}
              />
            ) : null}
          </>
        )}

        {activePoint ? (
          <>
            <line
              x1={activePoint.x}
              x2={activePoint.x}
              y1={padY}
              y2={padY + plotH}
              stroke={alpha(theme.palette.text.secondary, 0.35)}
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            {variant !== "bar" ? (
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r={4}
                fill={resolvedColor}
                stroke={theme.palette.background.paper}
                strokeWidth={2}
              />
            ) : null}
          </>
        ) : null}
      </svg>

      {interactive && hoverIndex !== null && activePoint ? (
        <Paper
          elevation={2}
          sx={{
            position: "absolute",
            left: Math.max(4, Math.min(svgWidth - 4, activePoint.x)),
            top: -8,
            transform:
              activePoint.x > svgWidth * 0.7
                ? "translate(-100%, -100%)"
                : "translate(-50%, -100%)",
            px: 1,
            py: 0.35,
            pointerEvents: "none",
            zIndex: 10,
            borderRadius: 1,
            border: 1,
            borderColor: "divider",
            whiteSpace: "nowrap",
          }}
        >
          <Typography
            variant="caption"
            sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
          >
            {labels?.[hoverIndex] ? `${labels[hoverIndex]}: ` : ""}
            {formatTooltipValue(data[hoverIndex], valueFormatter)}
          </Typography>
        </Paper>
      ) : null}
    </Box>
  );
}
