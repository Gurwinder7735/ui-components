"use client";

import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import { useId, useMemo, useRef, useState, type ReactNode } from "react";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from "./ChartPrimitives";
import {
  buildLinearPath,
  buildSmoothPath,
  computeNiceScale,
  formatAxisNumber,
  formatTooltipValue,
  resolveChartColor,
  useContainerWidth,
  type ChartPoint,
  type ChartSeries,
  type ChartTone,
} from "./chartUtils";

export type LineChartVariant = "line" | "area";
export type LineChartCurve = "smooth" | "linear";

export interface LineChartReferenceLine {
  value: number;
  label?: string;
  tone?: ChartTone;
}

export interface LinePointClickInfo {
  category: string;
  categoryIndex: number;
  seriesName: string;
  seriesIndex: number;
  value: number;
}

export interface LineChartProps {
  categories: string[];
  series: ChartSeries[];
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  variant?: LineChartVariant;
  curve?: LineChartCurve;
  stacked?: boolean;
  height?: number;
  strokeWidth?: number;
  showDots?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  referenceLine?: LineChartReferenceLine;
  valueFormatter?: (value: number) => string;
  framed?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onPointClick?: (info: LinePointClickInfo) => void;
}

/**
 * Multi-series responsive line and area chart with smooth/linear curves, reference lines, and hover crosshair.
 */
export function LineChart({
  categories,
  series,
  title,
  subtitle,
  actions,
  variant = "line",
  curve = "smooth",
  stacked = false,
  height = 280,
  strokeWidth = 2.5,
  showDots = false,
  showGrid = true,
  showLegend,
  referenceLine,
  valueFormatter,
  framed = true,
  loading = false,
  emptyMessage = "No line chart data available.",
  onPointClick,
}: LineChartProps) {
  const theme = useTheme();
  const baseGradId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const containerWidth = useContainerWidth(containerRef, 560);
  const [hiddenKeys, setHiddenKeys] = useState<Record<string, boolean>>({});
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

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

  const { scale, stackedTotals } = useMemo(() => {
    if (visibleSeries.length === 0 || categories.length === 0) {
      return {
        scale: computeNiceScale(0, 100, 5),
        stackedTotals: [] as number[][],
      };
    }

    let minVal = referenceLine ? referenceLine.value : Number.POSITIVE_INFINITY;
    let maxVal = referenceLine ? referenceLine.value : Number.NEGATIVE_INFINITY;
    const totals: number[][] = [];

    if (stacked) {
      const running = new Array<number>(categories.length).fill(0);
      minVal = Math.min(minVal, 0);
      visibleSeries.forEach((s) => {
        const seriesAcc: number[] = [];
        categories.forEach((_, catIdx) => {
          running[catIdx] += s.data[catIdx] ?? 0;
          seriesAcc.push(running[catIdx]);
          minVal = Math.min(minVal, running[catIdx]);
          maxVal = Math.max(maxVal, running[catIdx]);
        });
        totals.push(seriesAcc);
      });
    } else {
      visibleSeries.forEach((s) => {
        const vals: number[] = [];
        categories.forEach((_, catIdx) => {
          const val = s.data[catIdx] ?? 0;
          vals.push(val);
          minVal = Math.min(minVal, val);
          maxVal = Math.max(maxVal, val);
        });
        totals.push(vals);
      });
    }

    if (!Number.isFinite(minVal)) minVal = 0;
    if (!Number.isFinite(maxVal)) maxVal = 100;
    if (minVal > 0) minVal = 0;

    return {
      scale: computeNiceScale(minVal, maxVal, 5),
      stackedTotals: totals,
    };
  }, [visibleSeries, categories, stacked, referenceLine]);

  const padLeft = 48;
  const padRight = 16;
  const padTop = 14;
  const padBottom = 32;
  const plotW = Math.max(40, containerWidth - padLeft - padRight);
  const plotH = Math.max(40, height - padTop - padBottom);
  const valueRange = scale.max - scale.min || 1;

  const valueToY = (val: number) =>
    padTop + plotH - ((val - scale.min) / valueRange) * plotH;

  const catToX = (idx: number) =>
    categories.length === 1
      ? padLeft + plotW / 2
      : padLeft + (idx / (categories.length - 1)) * plotW;

  const buildPath = (pts: ChartPoint[]) =>
    curve === "smooth" ? buildSmoothPath(pts) : buildLinearPath(pts);

  const axisTextColor = theme.palette.text.secondary;
  const gridStroke = theme.palette.divider;
  const maxVisibleLabels = Math.max(2, Math.floor(plotW / 58));
  const labelStep = Math.max(1, Math.ceil(categories.length / maxVisibleLabels));

  const seriesGeometries = useMemo(() => {
    const baselineY = valueToY(Math.max(scale.min, 0));

    return visibleSeries.map((s, visIdx) => {
      const yValues = stackedTotals[visIdx] ?? [];
      const points: ChartPoint[] = categories.map((_, catIdx) => ({
        x: catToX(catIdx),
        y: valueToY(yValues[catIdx] ?? 0),
      }));

      const linePath = buildPath(points);
      let areaPath = "";

      if (variant === "area" && points.length > 0) {
        if (stacked && visIdx > 0) {
          const prevYValues = stackedTotals[visIdx - 1] ?? [];
          const prevPoints: ChartPoint[] = categories.map((_, catIdx) => ({
            x: catToX(catIdx),
            y: valueToY(prevYValues[catIdx] ?? 0),
          }));
          const reversedPrev = [...prevPoints].reverse();
          const lowerCurve = buildPath(reversedPrev).replace(/^M/, "L");
          areaPath = `${linePath} ${lowerCurve} Z`;
        } else {
          areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${points[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`;
        }
      }

      return {
        series: s,
        points,
        linePath,
        areaPath,
        gradId: `${baseGradId}-grad-${s.key}`,
      };
    });
  }, [
    visibleSeries,
    stackedTotals,
    categories,
    plotW,
    plotH,
    scale,
    variant,
    stacked,
    curve,
    baseGradId,
  ]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (categories.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - padLeft;
    const ratio = Math.max(0, Math.min(1, relX / plotW));
    const idx =
      categories.length === 1
        ? 0
        : Math.round(ratio * (categories.length - 1));
    setHoverIdx(idx);
  };

  const hoverX = hoverIdx !== null ? catToX(hoverIdx) : 0;
  const hoverY =
    hoverIdx !== null && seriesGeometries.length > 0
      ? seriesGeometries[0].points[hoverIdx]?.y ?? padTop + plotH / 2
      : padTop + plotH / 2;

  const tooltipRows =
    hoverIdx !== null
      ? visibleSeries.map((s) => ({
          label: s.name,
          value: formatTooltipValue(s.data[hoverIdx] ?? 0, valueFormatter),
          color: s.resolvedColor,
        }))
      : [];

  const refLineColor = referenceLine
    ? resolveChartColor(theme, { tone: referenceLine.tone ?? "warning" })
    : undefined;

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
        <svg
          width={containerWidth}
          height={height}
          viewBox={`0 0 ${containerWidth} ${height}`}
          role="img"
          aria-label={title ?? "Line chart"}
          style={{ display: "block", overflow: "visible" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            {seriesGeometries.map((geom) => (
              <linearGradient
                key={geom.gradId}
                id={geom.gradId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor={geom.series.resolvedColor}
                  stopOpacity={stacked ? 0.45 : 0.28}
                />
                <stop
                  offset="100%"
                  stopColor={geom.series.resolvedColor}
                  stopOpacity={stacked ? 0.12 : 0.02}
                />
              </linearGradient>
            ))}
          </defs>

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

          {referenceLine && refLineColor ? (
            <g>
              <line
                x1={padLeft}
                x2={padLeft + plotW}
                y1={valueToY(referenceLine.value)}
                y2={valueToY(referenceLine.value)}
                stroke={refLineColor}
                strokeWidth={1.5}
                strokeDasharray="6 4"
              />
              {referenceLine.label ? (
                <text
                  x={padLeft + plotW - 4}
                  y={valueToY(referenceLine.value) - 6}
                  textAnchor="end"
                  fill={refLineColor}
                  fontSize={11}
                  fontWeight={600}
                >
                  {referenceLine.label}
                </text>
              ) : null}
            </g>
          ) : null}

          {seriesGeometries.map((geom) => (
            <g key={geom.series.key}>
              {variant === "area" && geom.areaPath ? (
                <path d={geom.areaPath} fill={`url(#${geom.gradId})`} />
              ) : null}
              <path
                d={geom.linePath}
                fill="none"
                stroke={geom.series.resolvedColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {showDots
                ? geom.points.map((pt, catIdx) => (
                    <circle
                      key={catIdx}
                      cx={pt.x}
                      cy={pt.y}
                      r={3.25}
                      fill={geom.series.resolvedColor}
                      stroke={theme.palette.background.paper}
                      strokeWidth={1.5}
                      style={{ cursor: onPointClick ? "pointer" : "default" }}
                      onClick={() =>
                        onPointClick?.({
                          category: categories[catIdx],
                          categoryIndex: catIdx,
                          seriesName: geom.series.name,
                          seriesIndex: geom.series.originalIndex,
                          value: geom.series.data[catIdx] ?? 0,
                        })
                      }
                    />
                  ))
                : null}
            </g>
          ))}

          {hoverIdx !== null ? (
            <g>
              <line
                x1={hoverX}
                x2={hoverX}
                y1={padTop}
                y2={padTop + plotH}
                stroke={theme.palette.text.disabled}
                strokeDasharray="3 3"
                strokeWidth={1}
              />
              {seriesGeometries.map((geom) => {
                const pt = geom.points[hoverIdx];
                if (!pt) return null;
                return (
                  <circle
                    key={geom.series.key}
                    cx={pt.x}
                    cy={pt.y}
                    r={5}
                    fill={geom.series.resolvedColor}
                    stroke={theme.palette.background.paper}
                    strokeWidth={2}
                    style={{ cursor: onPointClick ? "pointer" : "default" }}
                    onClick={() =>
                      onPointClick?.({
                        category: categories[hoverIdx],
                        categoryIndex: hoverIdx,
                        seriesName: geom.series.name,
                        seriesIndex: geom.series.originalIndex,
                        value: geom.series.data[hoverIdx] ?? 0,
                      })
                    }
                  />
                );
              })}
            </g>
          ) : null}

          {categories.map((cat, idx) =>
            idx % labelStep === 0 ? (
              <text
                key={`${cat}-${idx}`}
                x={catToX(idx)}
                y={padTop + plotH + 20}
                textAnchor="middle"
                fill={hoverIdx === idx ? theme.palette.text.primary : axisTextColor}
                fontWeight={hoverIdx === idx ? 600 : 400}
                fontSize={11}
              >
                {cat.length > 10 ? `${cat.slice(0, 9)}…` : cat}
              </text>
            ) : null,
          )}
        </svg>

        {hoverIdx !== null ? (
          <ChartTooltip
            title={categories[hoverIdx]}
            rows={tooltipRows}
            x={hoverX}
            y={hoverY}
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
