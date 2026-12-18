"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import { useMemo, useState, type ReactNode } from "react";
import {
  ChartContainer,
  ChartLegend,
  ChartTooltip,
} from "./ChartPrimitives";
import {
  describeRingSegmentPath,
  formatTooltipValue,
  resolveChartColor,
  type ChartTone,
} from "./chartUtils";

export type DonutChartVariant = "donut" | "pie";
export type DonutLegendPosition = "right" | "bottom";

export interface DonutChartSegment {
  id?: string;
  label: string;
  value: number;
  tone?: ChartTone;
  color?: string;
}

export interface DonutChartProps {
  data: DonutChartSegment[];
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  variant?: DonutChartVariant;
  size?: number;
  thickness?: number;
  padAngle?: number;
  centerLabel?: string;
  centerValue?: string | number;
  showLegend?: boolean;
  legendPosition?: DonutLegendPosition;
  valueFormatter?: (value: number) => string;
  framed?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onSegmentClick?: (segment: DonutChartSegment, index: number) => void;
}

/**
 * Interactive donut and pie chart with center KPI summary and toggleable percentage legend.
 */
export function DonutChart({
  data,
  title,
  subtitle,
  actions,
  variant = "donut",
  size = 216,
  thickness = 32,
  padAngle = 2,
  centerLabel,
  centerValue,
  showLegend = true,
  legendPosition = "right",
  valueFormatter,
  framed = true,
  loading = false,
  emptyMessage = "No distribution data available.",
  onSegmentClick,
}: DonutChartProps) {
  const theme = useTheme();
  const [hiddenKeys, setHiddenKeys] = useState<Record<string, boolean>>({});
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const resolvedSegments = useMemo(
    () =>
      data.map((seg, idx) => ({
        ...seg,
        key: seg.id ?? `${seg.label}-${idx}`,
        originalIndex: idx,
        safeValue: Math.max(0, seg.value),
        resolvedColor: resolveChartColor(theme, {
          tone: seg.tone,
          color: seg.color,
          index: idx,
        }),
      })),
    [data, theme],
  );

  const visibleSegments = useMemo(
    () =>
      resolvedSegments.filter((seg) => !hiddenKeys[seg.key] && seg.safeValue > 0),
    [resolvedSegments, hiddenKeys],
  );

  const totalValue = useMemo(
    () => visibleSegments.reduce((sum, seg) => sum + seg.safeValue, 0),
    [visibleSegments],
  );

  const toggleSegment = (key: string) => {
    setHiddenKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isEmpty =
    data.length === 0 ||
    resolvedSegments.every((seg) => seg.safeValue <= 0);

  const cx = size / 2;
  const cy = size / 2;
  const outerRadius = size / 2 - 8;
  const innerRadius =
    variant === "pie" ? 0 : Math.max(20, outerRadius - thickness);
  const effectivePad = visibleSegments.length > 1 ? padAngle : 0;

  const slices = useMemo(() => {
    if (totalValue <= 0) return [];
    let currentAngle = 0;
    return visibleSegments.map((seg) => {
      const share = seg.safeValue / totalValue;
      const sweep = share * 360;
      const startAngle = currentAngle + effectivePad / 2;
      const endAngle = currentAngle + sweep - effectivePad / 2;
      currentAngle += sweep;

      return {
        ...seg,
        percentage: share * 100,
        startAngle,
        endAngle: Math.max(startAngle + 0.5, endAngle),
      };
    });
  }, [visibleSegments, totalValue, effectivePad]);

  const hoveredSlice = useMemo(
    () => slices.find((s) => s.key === hoveredKey) ?? null,
    [slices, hoveredKey],
  );

  const activeCenterLabel = hoveredSlice
    ? hoveredSlice.label
    : (centerLabel ?? "Total");
  const activeCenterValue = hoveredSlice
    ? formatTooltipValue(hoveredSlice.safeValue, valueFormatter)
    : centerValue !== undefined
      ? centerValue
      : formatTooltipValue(totalValue, valueFormatter);

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      actions={actions}
      framed={framed}
      loading={loading}
      isEmpty={isEmpty}
      emptyMessage={emptyMessage}
      height={size}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection:
            legendPosition === "right"
              ? { xs: "column", sm: "row" }
              : "column",
          alignItems: "center",
          justifyContent: legendPosition === "right" ? "space-between" : "center",
          gap: 3,
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: size,
            height: size,
            flexShrink: 0,
            userSelect: "none",
          }}
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={title ?? "Donut chart"}
            onMouseLeave={() => setHoveredKey(null)}
          >
            {slices.map((slice) => {
              const isHovered = hoveredKey === slice.key;
              const radius = isHovered ? outerRadius + 4 : outerRadius;
              const path = describeRingSegmentPath(
                cx,
                cy,
                radius,
                innerRadius,
                slice.startAngle,
                slice.endAngle,
              );

              return (
                <path
                  key={slice.key}
                  d={path}
                  fill={slice.resolvedColor}
                  fillOpacity={
                    hoveredKey === null || isHovered ? 0.94 : 0.45
                  }
                  style={{
                    cursor: onSegmentClick ? "pointer" : "default",
                    transition: "fill-opacity 150ms ease, d 150ms ease",
                  }}
                  onMouseEnter={() => setHoveredKey(slice.key)}
                  onClick={() =>
                    onSegmentClick?.(
                      data[slice.originalIndex],
                      slice.originalIndex,
                    )
                  }
                />
              );
            })}
          </svg>

          {variant === "donut" ? (
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                pointerEvents: "none",
                px: 2,
                textAlign: "center",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 500,
                  maxWidth: innerRadius * 1.6,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {activeCenterLabel}
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1.2,
                }}
              >
                {activeCenterValue}
              </Typography>
              {hoveredSlice ? (
                <Typography
                  variant="caption"
                  color="primary"
                  sx={{ fontWeight: 600, fontVariantNumeric: "tabular-nums" }}
                >
                  {hoveredSlice.percentage.toFixed(1)}%
                </Typography>
              ) : null}
            </Box>
          ) : null}

          {hoveredSlice && variant === "pie" ? (
            <ChartTooltip
              rows={[
                {
                  label: hoveredSlice.label,
                  value: `${formatTooltipValue(hoveredSlice.safeValue, valueFormatter)} (${hoveredSlice.percentage.toFixed(1)}%)`,
                  color: hoveredSlice.resolvedColor,
                },
              ]}
              x={cx}
              y={24}
              containerWidth={size}
            />
          ) : null}
        </Box>

        {showLegend ? (
          <Box
            sx={{
              flex: 1,
              width: legendPosition === "right" ? "100%" : "auto",
              minWidth: 0,
            }}
          >
            <ChartLegend
              direction={legendPosition === "right" ? "column" : "row"}
              align="center"
              items={resolvedSegments.map((seg) => {
                const isHidden = Boolean(hiddenKeys[seg.key]);
                const pct =
                  !isHidden && totalValue > 0
                    ? `${((seg.safeValue / totalValue) * 100).toFixed(1)}%`
                    : "—";
                return {
                  id: seg.key,
                  label: seg.label,
                  color: seg.resolvedColor,
                  hidden: isHidden,
                  meta: `${formatTooltipValue(seg.safeValue, valueFormatter)} (${pct})`,
                };
              })}
              onToggle={resolvedSegments.length > 1 ? toggleSegment : undefined}
            />
          </Box>
        ) : null}
      </Box>
    </ChartContainer>
  );
}
