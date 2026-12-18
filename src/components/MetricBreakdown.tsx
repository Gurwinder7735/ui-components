"use client";

import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { useMemo, useState, type ReactNode } from "react";
import { ChartContainer } from "./ChartPrimitives";
import type { StatChangeTone } from "./StatCard";
import {
  formatTooltipValue,
  resolveChartColor,
  type ChartTone,
} from "./chartUtils";

export type MetricBreakdownVariant = "both" | "stacked-bar" | "rows";

export interface MetricBreakdownItem {
  id?: string;
  label: string;
  value: number;
  displayValue?: string;
  change?: string;
  changeTone?: StatChangeTone;
  tone?: ChartTone;
  color?: string;
}

export interface MetricBreakdownProps {
  items: MetricBreakdownItem[];
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  totalLabel?: string;
  totalValue?: string | number;
  variant?: MetricBreakdownVariant;
  showPercentage?: boolean;
  valueFormatter?: (value: number) => string;
  framed?: boolean;
  loading?: boolean;
  emptyMessage?: string;
}

const changeColorMap: Record<StatChangeTone, string> = {
  positive: "success.main",
  negative: "error.main",
  neutral: "text.secondary",
};

/**
 * Proportional horizontal breakdown bar paired with tabular metric rows and optional deltas.
 */
export function MetricBreakdown({
  items,
  title,
  subtitle,
  actions,
  totalLabel,
  totalValue,
  variant = "both",
  showPercentage = true,
  valueFormatter,
  framed = true,
  loading = false,
  emptyMessage = "No breakdown data available.",
}: MetricBreakdownProps) {
  const theme = useTheme();
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const resolvedItems = useMemo(() => {
    const safeTotal = items.reduce(
      (sum, item) => sum + Math.max(0, item.value),
      0,
    );
    const maxVal = Math.max(1, ...items.map((i) => Math.max(0, i.value)));

    return items.map((item, idx) => {
      const safeValue = Math.max(0, item.value);
      const pct = safeTotal > 0 ? (safeValue / safeTotal) * 100 : 0;
      const barPct = (safeValue / maxVal) * 100;
      return {
        ...item,
        key: item.id ?? `${item.label}-${idx}`,
        safeValue,
        pct,
        barPct,
        resolvedColor: resolveChartColor(theme, {
          tone: item.tone,
          color: item.color,
          index: idx,
        }),
      };
    });
  }, [items, theme]);

  const totalSum = useMemo(
    () => resolvedItems.reduce((sum, i) => sum + i.safeValue, 0),
    [resolvedItems],
  );

  const isEmpty = items.length === 0 || totalSum <= 0;

  return (
    <ChartContainer
      title={title}
      subtitle={subtitle}
      actions={actions}
      framed={framed}
      loading={loading}
      isEmpty={isEmpty}
      emptyMessage={emptyMessage}
      height={180}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {totalLabel || totalValue !== undefined ? (
          <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.25 }}>
            {totalValue !== undefined ? (
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
              >
                {totalValue}
              </Typography>
            ) : null}
            {totalLabel ? (
              <Typography variant="body2" color="text.secondary">
                {totalLabel}
              </Typography>
            ) : null}
          </Box>
        ) : null}

        {variant === "both" || variant === "stacked-bar" ? (
          <Box
            sx={{
              display: "flex",
              width: "100%",
              height: 12,
              borderRadius: 999,
              overflow: "hidden",
              gap: "2px",
              bgcolor:
                theme.palette.mode === "dark"
                  ? alpha(theme.palette.common.white, 0.08)
                  : alpha(theme.palette.common.black, 0.06),
            }}
          >
            {resolvedItems.map((item) => {
              const formatted =
                item.displayValue ??
                formatTooltipValue(item.safeValue, valueFormatter);
              const isDimmed = hoveredKey !== null && hoveredKey !== item.key;

              return (
                <Tooltip
                  key={item.key}
                  title={`${item.label}: ${formatted} (${item.pct.toFixed(1)}%)`}
                  arrow
                >
                  <Box
                    onMouseEnter={() => setHoveredKey(item.key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    sx={{
                      width: `${item.pct}%`,
                      minWidth: item.pct > 0 ? 4 : 0,
                      height: "100%",
                      bgcolor: item.resolvedColor,
                      opacity: isDimmed ? 0.38 : 1,
                      transition: "opacity 150ms ease",
                      cursor: "default",
                    }}
                  />
                </Tooltip>
              );
            })}
          </Box>
        ) : null}

        {variant === "both" || variant === "rows" ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {resolvedItems.map((item) => {
              const formatted =
                item.displayValue ??
                formatTooltipValue(item.safeValue, valueFormatter);
              const isHighlighted = hoveredKey === item.key;
              const isDimmed = hoveredKey !== null && !isHighlighted;

              return (
                <Box
                  key={item.key}
                  onMouseEnter={() => setHoveredKey(item.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.6,
                    opacity: isDimmed ? 0.5 : 1,
                    transition: "opacity 150ms ease",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1.5,
                    }}
                  >
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        minWidth: 0,
                      }}
                    >
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          bgcolor: item.resolvedColor,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.label}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "baseline",
                        gap: 1.25,
                        flexShrink: 0,
                      }}
                    >
                      {item.change ? (
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 600,
                            fontVariantNumeric: "tabular-nums",
                            color:
                              changeColorMap[item.changeTone ?? "neutral"],
                          }}
                        >
                          {item.change}
                        </Typography>
                      ) : null}
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 600,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {formatted}
                      </Typography>
                      {showPercentage ? (
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          sx={{
                            minWidth: 42,
                            textAlign: "right",
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {item.pct.toFixed(1)}%
                        </Typography>
                      ) : null}
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      width: "100%",
                      height: 6,
                      borderRadius: 999,
                      overflow: "hidden",
                      bgcolor:
                        theme.palette.mode === "dark"
                          ? alpha(theme.palette.common.white, 0.08)
                          : alpha(theme.palette.common.black, 0.05),
                    }}
                  >
                    <Box
                      sx={{
                        width: `${item.barPct}%`,
                        height: "100%",
                        borderRadius: 999,
                        bgcolor: item.resolvedColor,
                        transition: "width 250ms ease",
                      }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Box>
        ) : null}
      </Box>
    </ChartContainer>
  );
}
