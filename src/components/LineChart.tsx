"use client";

import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import { ChartsReferenceLine } from "@mui/x-charts/ChartsReferenceLine";
import { LineChart as MuiLineChart } from "@mui/x-charts/LineChart";
import { useMemo, useState, type ReactNode } from "react";
import { ChartContainer, ChartLegend } from "./ChartPrimitives";
import {
  formatAxisNumber,
  formatTooltipValue,
  resolveChartColor,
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
 * Multi-series responsive line and area chart backed by MUI X LineChart.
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
  const [hiddenKeys, setHiddenKeys] = useState<Record<string, boolean>>({});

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

  const muiSeries = useMemo(
    () =>
      visibleSeries.map((s) => ({
        id: s.key,
        label: s.name,
        data: s.data,
        color: s.resolvedColor,
        area: variant === "area",
        curve: (curve === "smooth" ? "monotoneX" : "linear") as
          | "monotoneX"
          | "linear",
        stack: stacked ? "total" : undefined,
        showMark: showDots,
        valueFormatter: (val: number | null) =>
          val === null ? "" : formatTooltipValue(val, valueFormatter),
      })),
    [visibleSeries, variant, curve, stacked, showDots, valueFormatter],
  );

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
      <Box sx={{ width: "100%" }}>
        {visibleSeries.length === 0 ? (
          <Box
            sx={{
              height,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "text.secondary",
              typography: "body2",
            }}
          >
            All series hidden — click a legend item below to display.
          </Box>
        ) : (
          <MuiLineChart
            height={height}
            series={muiSeries}
            xAxis={[{ scaleType: "point", data: categories }]}
            yAxis={[
              {
                width: 52,
                valueFormatter: (val: number) =>
                  formatAxisNumber(val, valueFormatter),
              },
            ]}
            grid={{ horizontal: showGrid }}
            hideLegend
            onMarkClick={
              onPointClick
                ? (_event, itemIdentifier) => {
                    const matched = visibleSeries.find(
                      (s) => s.key === itemIdentifier.seriesId,
                    );
                    if (!matched) return;
                    const catIdx = itemIdentifier.dataIndex ?? 0;
                    onPointClick({
                      category: categories[catIdx] ?? "",
                      categoryIndex: catIdx,
                      seriesName: matched.name,
                      seriesIndex: matched.originalIndex,
                      value: matched.data[catIdx] ?? 0,
                    });
                  }
                : undefined
            }
            margin={{ top: 16, right: 16, bottom: 28, left: 8 }}
          >
            {referenceLine && refLineColor ? (
              <ChartsReferenceLine
                y={referenceLine.value}
                label={referenceLine.label}
                lineStyle={{
                  stroke: refLineColor,
                  strokeDasharray: "6 4",
                  strokeWidth: 1.5,
                }}
                labelStyle={{
                  fill: refLineColor,
                  fontSize: 11,
                  fontWeight: 600,
                }}
              />
            ) : null}
          </MuiLineChart>
        )}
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
