"use client";

import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import { SparkLineChart } from "@mui/x-charts/SparkLineChart";
import {
  formatTooltipValue,
  resolveChartColor,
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
 * Compact inline trend visualization backed by MUI X SparkLineChart.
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
  interactive = true,
  valueFormatter,
  ariaLabel = "Sparkline trend chart",
}: SparklineProps) {
  const theme = useTheme();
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

  const isBar = variant === "bar";

  return (
    <Box
      role="img"
      aria-label={ariaLabel}
      sx={{
        width,
        height,
        "& svg": { overflow: "visible" },
      }}
    >
      <SparkLineChart
        data={data}
        plotType={isBar ? "bar" : "line"}
        area={variant === "area"}
        curve={curve === "smooth" ? "monotoneX" : "linear"}
        color={resolvedColor}
        height={height}
        width={typeof width === "number" ? width : undefined}
        showTooltip={interactive}
        showHighlight={interactive}
        xAxis={
          labels && labels.length > 0
            ? {
                scaleType: isBar ? "band" : "point",
                data: labels,
              }
            : undefined
        }
        valueFormatter={(val) =>
          val === null ? "" : formatTooltipValue(val, valueFormatter)
        }
        margin={{ top: 4, right: 4, bottom: 4, left: 4 }}
      />
    </Box>
  );
}
