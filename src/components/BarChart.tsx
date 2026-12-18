"use client";

import Box from "@mui/material/Box";
import { alpha, useTheme } from "@mui/material/styles";
import { useMemo, useRef, useState, type ReactNode } from "react";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from "./ChartPrimitives";
import {
  computeNiceScale,
  formatAxisNumber,
  formatTooltipValue,
  resolveChartColor,
  useContainerWidth,
  type ChartSeries,
} from "./chartUtils";

export type BarChartLayout = "vertical" | "horizontal";

export interface BarClickInfo {
  category: string;
  categoryIndex: number;
  seriesName: string;
  seriesIndex: number;
  value: number;
}

export interface BarChartProps {
  categories: string[];
  series: ChartSeries[];
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  layout?: BarChartLayout;
  stacked?: boolean;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showValues?: boolean;
  valueFormatter?: (value: number) => string;
  barRadius?: number;
  framed?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onBarClick?: (info: BarClickInfo) => void;
}

/**
 * Responsive vertical and horizontal bar chart supporting grouped and stacked series.
 */
export function BarChart({
  categories,
  series,
  title,
  subtitle,
  actions,
  layout = "vertical",
  stacked = false,
  height = 280,
  showGrid = true,
  showLegend,
  showValues = false,
  valueFormatter,
  barRadius = 6,
  framed = true,
  loading = false,
  emptyMessage = "No bar chart data available.",
  onBarClick,
}: BarChartProps) {
  const theme = useTheme();
  const containerRef = useRef<HTMLDivElement>(null);
  const containerWidth = useContainerWidth(containerRef, 560);
  const [hiddenKeys, setHiddenKeys] = useState<Record<string, boolean>>({});
  const [hoverState, setHoverState] = useState<{
    catIdx: number;
    x: number;
    y: number;
  } | null>(null);

  const resolvedSeries = useMemo(
    () =>
      series.map((s, idx) => ({
        ...s,
        key: s.id ?? `${s.name}-${idx}`,
        originalIndex: idx,
        resolvedColor: resolveChartColor(theme, {
          tone: s.tone,
          color: s.color,
          index: idx,
        }),
      })),
    [series, theme],
  );

  const visibleSeries = useMemo(
    () => resolvedSeries.filter((s) => !hiddenKeys[s.key]),
    [resolvedSeries, hiddenKeys],
  );

  const toggleSeries = (key: string) => {
    setHiddenKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isEmpty = categories.length === 0 || series.length === 0;
  const shouldShowLegend = showLegend ?? series.length > 1;

  const { scale } = useMemo(() => {
    if (visibleSeries.length === 0 || categories.length === 0) {
      return { scale: computeNiceScale(0, 100, 5) };
    }

    let minVal = 0;
    let maxVal = 0;

    if (stacked) {
      categories.forEach((_, catIdx) => {
        let posSum = 0;
        let negSum = 0;
        visibleSeries.forEach((s) => {
          const val = s.data[catIdx] ?? 0;
          if (val >= 0) posSum += val;
          else negSum += val;
        });
        maxVal = Math.max(maxVal, posSum);
        minVal = Math.min(minVal, negSum);
      });
    } else {
      visibleSeries.forEach((s) => {
        categories.forEach((_, catIdx) => {
          const val = s.data[catIdx] ?? 0;
          minVal = Math.min(minVal, val);
          maxVal = Math.max(maxVal, val);
        });
      });
    }

    return { scale: computeNiceScale(minVal, maxVal, 5) };
  }, [visibleSeries, categories, stacked]);

  const axisTextColor = theme.palette.text.secondary;
  const gridStroke = theme.palette.divider;
  const valueRange = scale.max - scale.min || 1;
  const baselineValue = Math.max(scale.min, Math.min(scale.max, 0));

  const renderVertical = () => {
    const padLeft = 48;
    const padRight = 16;
    const padTop = showValues ? 22 : 12;
    const padBottom = 32;
    const plotW = Math.max(40, containerWidth - padLeft - padRight);
    const plotH = Math.max(40, height - padTop - padBottom);

    const valueToY = (val: number) =>
      padTop + plotH - ((val - scale.min) / valueRange) * plotH;
    const zeroY = valueToY(baselineValue);

    const groupStep = plotW / Math.max(1, categories.length);
    const groupWidth = Math.min(groupStep * 0.72, stacked ? 56 : 72);
    const seriesCount = Math.max(1, visibleSeries.length);
    const innerGap = stacked || seriesCount === 1 ? 0 : 4;
    const barW = stacked
      ? groupWidth
      : Math.max(
          4,
          (groupWidth - innerGap * (seriesCount - 1)) / seriesCount,
        );

    const maxVisibleLabels = Math.max(2, Math.floor(plotW / 56));
    const labelStep = Math.max(1, Math.ceil(categories.length / maxVisibleLabels));

    return (
      <svg
        width={containerWidth}
        height={height}
        viewBox={`0 0 ${containerWidth} ${height}`}
        role="img"
        aria-label={title ?? "Bar chart"}
        style={{ display: "block", overflow: "visible" }}
        onMouseLeave={() => setHoverState(null)}
      >
        {scale.ticks.map((tick) => {
          const y = valueToY(tick);
          return (
            <g key={tick}>
              {showGrid ? (
                <line
                  x1={padLeft}
                  x2={padLeft + plotW}
                  y1={y}
                  y2={y}
                  stroke={tick === 0 ? theme.palette.text.disabled : gridStroke}
                  strokeDasharray={tick === 0 ? undefined : "4 4"}
                  strokeWidth={1}
                />
              ) : null}
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fill={axisTextColor}
                fontSize={11}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatAxisNumber(tick, valueFormatter)}
              </text>
            </g>
          );
        })}

        {categories.map((cat, catIdx) => {
          const bandX = padLeft + catIdx * groupStep;
          const groupStartX = bandX + (groupStep - groupWidth) / 2;
          const isHovered = hoverState?.catIdx === catIdx;

          let posAccum = 0;
          let negAccum = 0;

          return (
            <g
              key={`${cat}-${catIdx}`}
              onMouseMove={(e) => {
                const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                if (!rect) return;
                setHoverState({
                  catIdx,
                  x: bandX + groupStep / 2,
                  y: Math.max(28, Math.min(height - 28, e.clientY - rect.top)),
                });
              }}
            >
              <rect
                x={bandX}
                y={padTop}
                width={groupStep}
                height={plotH}
                fill={
                  isHovered
                    ? alpha(theme.palette.primary.main, 0.06)
                    : "transparent"
                }
                rx={4}
              />

              {visibleSeries.map((s, visIdx) => {
                const val = s.data[catIdx] ?? 0;
                let topVal = val;
                let bottomVal = baselineValue;

                if (stacked) {
                  if (val >= 0) {
                    bottomVal = posAccum;
                    posAccum += val;
                    topVal = posAccum;
                  } else {
                    bottomVal = negAccum;
                    negAccum += val;
                    topVal = negAccum;
                  }
                }

                const y1 = valueToY(topVal);
                const y2 = stacked ? valueToY(bottomVal) : zeroY;
                const rectY = Math.min(y1, y2);
                const rectH = Math.max(val === 0 ? 0 : 2, Math.abs(y2 - y1));
                const rectX = stacked
                  ? groupStartX
                  : groupStartX + visIdx * (barW + innerGap);
                const radius = Math.min(barRadius, barW / 2, rectH / 2);

                return (
                  <g key={s.key}>
                    <rect
                      x={rectX}
                      y={rectY}
                      width={barW}
                      height={rectH}
                      rx={radius}
                      fill={s.resolvedColor}
                      fillOpacity={
                        hoverState === null || isHovered ? 0.92 : 0.45
                      }
                      style={{
                        cursor: onBarClick ? "pointer" : "default",
                        transition: "fill-opacity 150ms ease",
                      }}
                      onClick={() =>
                        onBarClick?.({
                          category: cat,
                          categoryIndex: catIdx,
                          seriesName: s.name,
                          seriesIndex: s.originalIndex,
                          value: val,
                        })
                      }
                    />
                    {showValues && !stacked && val !== 0 ? (
                      <text
                        x={rectX + barW / 2}
                        y={val >= 0 ? rectY - 5 : rectY + rectH + 12}
                        textAnchor="middle"
                        fill={axisTextColor}
                        fontSize={10}
                        fontWeight={600}
                        style={{ fontVariantNumeric: "tabular-nums" }}
                      >
                        {formatAxisNumber(val, valueFormatter)}
                      </text>
                    ) : null}
                  </g>
                );
              })}

              {catIdx % labelStep === 0 ? (
                <text
                  x={bandX + groupStep / 2}
                  y={padTop + plotH + 20}
                  textAnchor="middle"
                  fill={axisTextColor}
                  fontSize={11}
                >
                  {cat.length > 12 ? `${cat.slice(0, 11)}…` : cat}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    );
  };

  const renderHorizontal = () => {
    const padLeft = 92;
    const padRight = showValues ? 46 : 18;
    const padTop = 8;
    const padBottom = 28;
    const plotW = Math.max(40, containerWidth - padLeft - padRight);
    const plotH = Math.max(40, height - padTop - padBottom);

    const valueToX = (val: number) =>
      padLeft + ((val - scale.min) / valueRange) * plotW;
    const zeroX = valueToX(baselineValue);

    const groupStep = plotH / Math.max(1, categories.length);
    const groupHeight = Math.min(groupStep * 0.7, stacked ? 28 : 40);
    const seriesCount = Math.max(1, visibleSeries.length);
    const innerGap = stacked || seriesCount === 1 ? 0 : 3;
    const barH = stacked
      ? groupHeight
      : Math.max(
          4,
          (groupHeight - innerGap * (seriesCount - 1)) / seriesCount,
        );

    return (
      <svg
        width={containerWidth}
        height={height}
        viewBox={`0 0 ${containerWidth} ${height}`}
        role="img"
        aria-label={title ?? "Horizontal bar chart"}
        style={{ display: "block", overflow: "visible" }}
        onMouseLeave={() => setHoverState(null)}
      >
        {scale.ticks.map((tick) => {
          const x = valueToX(tick);
          return (
            <g key={tick}>
              {showGrid ? (
                <line
                  x1={x}
                  x2={x}
                  y1={padTop}
                  y2={padTop + plotH}
                  stroke={tick === 0 ? theme.palette.text.disabled : gridStroke}
                  strokeDasharray={tick === 0 ? undefined : "4 4"}
                  strokeWidth={1}
                />
              ) : null}
              <text
                x={x}
                y={padTop + plotH + 18}
                textAnchor="middle"
                fill={axisTextColor}
                fontSize={11}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatAxisNumber(tick, valueFormatter)}
              </text>
            </g>
          );
        })}

        {categories.map((cat, catIdx) => {
          const bandY = padTop + catIdx * groupStep;
          const groupStartY = bandY + (groupStep - groupHeight) / 2;
          const isHovered = hoverState?.catIdx === catIdx;

          let posAccum = 0;
          let negAccum = 0;

          return (
            <g
              key={`${cat}-${catIdx}`}
              onMouseMove={(e) => {
                const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                if (!rect) return;
                setHoverState({
                  catIdx,
                  x: Math.max(padLeft, Math.min(containerWidth - 20, e.clientX - rect.left)),
                  y: bandY + groupStep / 2,
                });
              }}
            >
              <rect
                x={padLeft}
                y={bandY}
                width={plotW}
                height={groupStep}
                fill={
                  isHovered
                    ? alpha(theme.palette.primary.main, 0.06)
                    : "transparent"
                }
                rx={4}
              />

              <text
                x={padLeft - 10}
                y={bandY + groupStep / 2 + 4}
                textAnchor="end"
                fill={axisTextColor}
                fontSize={11}
              >
                {cat.length > 13 ? `${cat.slice(0, 12)}…` : cat}
              </text>

              {visibleSeries.map((s, visIdx) => {
                const val = s.data[catIdx] ?? 0;
                let endVal = val;
                let startVal = baselineValue;

                if (stacked) {
                  if (val >= 0) {
                    startVal = posAccum;
                    posAccum += val;
                    endVal = posAccum;
                  } else {
                    startVal = negAccum;
                    negAccum += val;
                    endVal = negAccum;
                  }
                }

                const x1 = stacked ? valueToX(startVal) : zeroX;
                const x2 = valueToX(endVal);
                const rectX = Math.min(x1, x2);
                const rectW = Math.max(val === 0 ? 0 : 2, Math.abs(x2 - x1));
                const rectY = stacked
                  ? groupStartY
                  : groupStartY + visIdx * (barH + innerGap);
                const radius = Math.min(barRadius, barH / 2, rectW / 2);

                return (
                  <g key={s.key}>
                    <rect
                      x={rectX}
                      y={rectY}
                      width={rectW}
                      height={barH}
                      rx={radius}
                      fill={s.resolvedColor}
                      fillOpacity={
                        hoverState === null || isHovered ? 0.92 : 0.45
                      }
                      style={{
                        cursor: onBarClick ? "pointer" : "default",
                        transition: "fill-opacity 150ms ease",
                      }}
                      onClick={() =>
                        onBarClick?.({
                          category: cat,
                          categoryIndex: catIdx,
                          seriesName: s.name,
                          seriesIndex: s.originalIndex,
                          value: val,
                        })
                      }
                    />
                    {showValues && !stacked && val !== 0 ? (
                      <text
                        x={val >= 0 ? rectX + rectW + 6 : rectX - 6}
                        y={rectY + barH / 2 + 4}
                        textAnchor={val >= 0 ? "start" : "end"}
                        fill={axisTextColor}
                        fontSize={10}
                        fontWeight={600}
                        style={{ fontVariantNumeric: "tabular-nums" }}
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
      </svg>
    );
  };

  const tooltipRows =
    hoverState !== null
      ? visibleSeries.map((s) => ({
          label: s.name,
          value: formatTooltipValue(s.data[hoverState.catIdx] ?? 0, valueFormatter),
          color: s.resolvedColor,
        }))
      : [];

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      actions={actions}
      framed={framed}
      loading={loading}
      isEmpty={isEmpty}
      emptyMessage={emptyMessage}
      height={height}
    >
      <Box
        ref={containerRef}
        sx={{ position: "relative", width: "100%", userSelect: "none" }}
      >
        {layout === "horizontal" ? renderHorizontal() : renderVertical()}

        {hoverState !== null ? (
          <ChartTooltip
            title={categories[hoverState.catIdx]}
            rows={tooltipRows}
            x={hoverState.x}
            y={hoverState.y}
            containerWidth={containerWidth}
          />
        ) : null}
      </Box>

      {shouldShowLegend ? (
        <ChartLegend
          items={resolvedSeries.map((s) => ({
            id: s.key,
            label: s.name,
            color: s.resolvedColor,
            hidden: Boolean(hiddenKeys[s.key]),
          }))}
          onToggle={resolvedSeries.length > 1 ? toggleSeries : undefined}
        />
      ) : null}
    </ChartContainer>
  );
}
