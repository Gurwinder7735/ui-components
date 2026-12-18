"use client";

import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import { BarChart as MuiBarChart } from "@mui/x-charts/BarChart";
import { useMemo, useState, type ReactNode } from "react";
import { ChartContainer, ChartLegend } from "./ChartPrimitives";
import {
  formatAxisNumber,
  formatTooltipValue,
  resolveChartColor,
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
 * Responsive vertical and horizontal bar chart backed by MUI X BarChart.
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
  const isHorizontal = layout === "horizontal";

  const muiSeries = useMemo(
    () =>
      visibleSeries.map((s) => ({
        id: s.key,
        label: s.name,
        data: s.data,
        color: s.resolvedColor,
        stack: stacked ? "total" : undefined,
        barLabel: showValues ? ("value" as const) : undefined,
        valueFormatter: (val: number | null) =>
          val === null ? "" : formatTooltipValue(val, valueFormatter),
      })),
    [visibleSeries, stacked, showValues, valueFormatter],
  );

  const axisFormatter = (val: number) => formatAxisNumber(val, valueFormatter);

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
          <MuiBarChart
            height={height}
            layout={layout}
            series={muiSeries}
            xAxis={
              isHorizontal
                ? [{ valueFormatter: axisFormatter }]
                : [{ scaleType: "band", data: categories }]
            }
            yAxis={
              isHorizontal
                ? [{ scaleType: "band", data: categories, width: 96 }]
                : [{ width: 52, valueFormatter: axisFormatter }]
            }
            grid={{
              horizontal: showGrid && !isHorizontal,
              vertical: showGrid && isHorizontal,
            }}
            borderRadius={barRadius}
            hideLegend
            onItemClick={
              onBarClick
                ? (_event, itemIdentifier) => {
                    const matched = visibleSeries.find(
                      (s) => s.key === itemIdentifier.seriesId,
                    );
                    if (!matched) return;
                    const catIdx = itemIdentifier.dataIndex;
                    onBarClick({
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
          />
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
