"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { useMemo, useRef, useState, type ReactNode } from "react";
import { ChartContainer, ChartTooltip } from "./ChartPrimitives";
import {
  formatAxisNumber,
  formatTooltipValue,
  resolveChartColor,
  useContainerWidth,
  type ChartTone,
} from "./chartUtils";

export interface HeatmapCell {
  x: number | string;
  y: number | string;
  value: number;
  label?: string;
}

export interface HeatmapClickInfo {
  xLabel: string;
  yLabel: string;
  xIndex: number;
  yIndex: number;
  value: number;
}

export interface HeatmapChartProps {
  xLabels: string[];
  yLabels: string[];
  data: HeatmapCell[];
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  tone?: ChartTone;
  color?: string;
  showValues?: boolean;
  showLegend?: boolean;
  cellHeight?: number;
  cellGap?: number;
  cellRadius?: number;
  valueFormatter?: (value: number) => string;
  framed?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onCellClick?: (info: HeatmapClickInfo) => void;
}

/**
 * Two-dimensional matrix heatmap for activity density, cohorts, and correlation grids.
 */
export function HeatmapChart({
  xLabels,
  yLabels,
  data,
  title,
  subtitle,
  actions,
  tone = "primary",
  color,
  showValues = false,
  showLegend = true,
  cellHeight = 30,
  cellGap = 4,
  cellRadius = 6,
  valueFormatter,
  framed = true,
  loading = false,
  emptyMessage = "No heatmap data available.",
  onCellClick,
}: HeatmapChartProps) {
  const theme = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const containerWidth = useContainerWidth(containerRef, 560);
  const [hovered, setHovered] = useState<{
    xIdx: number;
    yIdx: number;
    value: number;
    label?: string;
    x: number;
    y: number;
  } | null>(null);

  const baseColor = resolveChartColor(theme, { tone, color });
  const emptyCellColor =
    theme.palette.mode === "dark"
      ? alpha(theme.palette.common.white, 0.05)
      : alpha(theme.palette.common.black, 0.04);

  const { cellMap, minVal, maxVal } = useMemo(() => {
    const map = new Map<string, HeatmapCell>();
    const xIndexMap = new Map<string, number>();
    const yIndexMap = new Map<string, number>();

    xLabels.forEach((lbl, idx) => xIndexMap.set(lbl, idx));
    yLabels.forEach((lbl, idx) => yIndexMap.set(lbl, idx));

    let min = Number.POSITIVE_INFINITY;
    let max = Number.NEGATIVE_INFINITY;

    data.forEach((cell) => {
      const xi =
        typeof cell.x === "number" ? cell.x : (xIndexMap.get(cell.x) ?? -1);
      const yi =
        typeof cell.y === "number" ? cell.y : (yIndexMap.get(cell.y) ?? -1);
      if (xi >= 0 && xi < xLabels.length && yi >= 0 && yi < yLabels.length) {
        map.set(`${xi}:${yi}`, cell);
        min = Math.min(min, cell.value);
        max = Math.max(max, cell.value);
      }
    });

    if (!Number.isFinite(min)) min = 0;
    if (!Number.isFinite(max)) max = 0;

    return { cellMap: map, minVal: min, maxVal: max };
  }, [xLabels, yLabels, data]);

  const isEmpty = xLabels.length === 0 || yLabels.length === 0 || data.length === 0;

  const padLeft = 60;
  const padTop = 8;
  const padBottom = 26;
  const gridWidth = Math.max(60, containerWidth - padLeft);
  const cols = Math.max(1, xLabels.length);
  const rows = Math.max(1, yLabels.length);
  const cellWidth = Math.max(
    8,
    (gridWidth - cellGap * (cols - 1)) / cols,
  );
  const svgHeight = padTop + rows * cellHeight + Math.max(0, rows - 1) * cellGap + padBottom;
  const span = maxVal - minVal;

  const getIntensityOpacity = (val: number) => {
    if (span <= 0) return val > 0 ? 0.75 : 0.1;
    const ratio = (val - minVal) / span;
    return 0.14 + ratio * 0.84;
  };

  const maxVisibleXLabels = Math.max(2, Math.floor(gridWidth / 44));
  const xLabelStep = Math.max(1, Math.ceil(cols / maxVisibleXLabels));

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      actions={actions}
      framed={framed}
      loading={loading}
      isEmpty={isEmpty}
      emptyMessage={emptyMessage}
      height={svgHeight}
    >
      <Box
        ref={containerRef}
        sx={{ position: "relative", width: "100%", userSelect: "none" }}
      >
        <svg
          width={containerWidth}
          height={svgHeight}
          viewBox={`0 0 ${containerWidth} ${svgHeight}`}
          role="img"
          aria-label={title ?? "Heatmap chart"}
          style={{ display: "block", overflow: "visible" }}
          onMouseLeave={() => setHovered(null)}
        >
          {yLabels.map((yLabel, yIdx) => {
            const y = padTop + yIdx * (cellHeight + cellGap);
            return (
              <g key={`${yLabel}-${yIdx}`}>
                <text
                  x={padLeft - 10}
                  y={y + cellHeight / 2 + 4}
                  textAnchor="end"
                  fill={theme.palette.text.secondary}
                  fontSize={11}
                >
                  {yLabel.length > 8 ? `${yLabel.slice(0, 7)}…` : yLabel}
                </text>

                {xLabels.map((xLabel, xIdx) => {
                  const x = padLeft + xIdx * (cellWidth + cellGap);
                  const cell = cellMap.get(`${xIdx}:${yIdx}`);
                  const val = cell?.value;
                  const opacity =
                    val !== undefined ? getIntensityOpacity(val) : 0;
                  const isHovered =
                    hovered?.xIdx === xIdx && hovered?.yIdx === yIdx;

                  return (
                    <g
                      key={`${xIdx}-${yIdx}`}
                      onMouseEnter={() => {
                        if (val === undefined) return;
                        setHovered({
                          xIdx,
                          yIdx,
                          value: val,
                          label: cell?.label,
                          x: x + cellWidth / 2,
                          y: y + cellHeight / 2,
                        });
                      }}
                      onClick={() => {
                        if (val === undefined) return;
                        onCellClick?.({
                          xLabel,
                          yLabel,
                          xIndex: xIdx,
                          yIndex: yIdx,
                          value: val,
                        });
                      }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={cellWidth}
                        height={cellHeight}
                        rx={Math.min(cellRadius, cellWidth / 2, cellHeight / 2)}
                        fill={val !== undefined ? baseColor : emptyCellColor}
                        fillOpacity={val !== undefined ? opacity : 1}
                        stroke={
                          isHovered ? theme.palette.text.primary : "transparent"
                        }
                        strokeWidth={isHovered ? 1.5 : 0}
                        style={{
                          cursor:
                            val !== undefined && onCellClick
                              ? "pointer"
                              : "default",
                          transition: "stroke 120ms ease",
                        }}
                      />
                      {showValues && val !== undefined && cellWidth >= 24 ? (
                        <text
                          x={x + cellWidth / 2}
                          y={y + cellHeight / 2 + 4}
                          textAnchor="middle"
                          fontSize={10}
                          fontWeight={600}
                          fill={
                            opacity > 0.55
                              ? theme.palette.getContrastText(baseColor)
                              : theme.palette.text.primary
                          }
                          style={{
                            pointerEvents: "none",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {formatAxisNumber(val, valueFormatter)}
                        </text>
                      ) : null}
                    </g>
                  );
                })}
              </g>
            );
          })}

          {xLabels.map((xLabel, xIdx) =>
            xIdx % xLabelStep === 0 ? (
              <text
                key={`${xLabel}-${xIdx}`}
                x={padLeft + xIdx * (cellWidth + cellGap) + cellWidth / 2}
                y={svgHeight - 6}
                textAnchor="middle"
                fill={theme.palette.text.secondary}
                fontSize={11}
              >
                {xLabel.length > 8 ? `${xLabel.slice(0, 7)}…` : xLabel}
              </text>
            ) : null,
          )}
        </svg>

        {hovered ? (
          <ChartTooltip
            title={`${yLabels[hovered.yIdx]} • ${xLabels[hovered.xIdx]}`}
            rows={[
              {
                label: hovered.label ?? "Value",
                value: formatTooltipValue(hovered.value, valueFormatter),
                color: baseColor,
              },
            ]}
            x={hovered.x}
            y={hovered.y}
            containerWidth={containerWidth}
          />
        ) : null}
      </Box>

      {showLegend ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 1,
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            {formatAxisNumber(minVal, valueFormatter)}
          </Typography>
          <Box sx={{ display: "flex", gap: 0.5 }}>
            {[0.14, 0.35, 0.56, 0.78, 0.98].map((op, idx) => (
              <Box
                key={idx}
                sx={{
                  width: 14,
                  height: 10,
                  borderRadius: 0.75,
                  bgcolor: alpha(baseColor, op),
                }}
              />
            ))}
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            {formatAxisNumber(maxVal, valueFormatter)}
          </Typography>
        </Box>
      ) : null}
    </ChartContainer>
  );
}
