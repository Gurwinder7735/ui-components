"use client";

import type { Theme } from "@mui/material/styles";
import { useEffect, useState, type RefObject } from "react";
import { tokens } from "../tokens";

export type ChartTone =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "neutral";

export interface ChartSeries {
  id?: string;
  name: string;
  data: number[];
  tone?: ChartTone;
  color?: string;
}

export interface ChartPoint {
  x: number;
  y: number;
}

export interface NiceScale {
  min: number;
  max: number;
  step: number;
  ticks: number[];
}

const DEFAULT_TONE_CYCLE: ChartTone[] = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "error",
];

const EXTRA_PALETTE = [
  "#0EA5E9",
  "#EC4899",
  "#14B8A6",
  "#F59E0B",
  "#8B5CF6",
  "#10B981",
];

/**
 * Resolves a series or segment color from explicit hex, semantic tone, or cycle index.
 */
export function resolveChartColor(
  theme: Theme,
  options: { tone?: ChartTone; color?: string; index?: number } = {},
): string {
  if (options.color) {
    return options.color;
  }

  const tone =
    options.tone ??
    (options.index !== undefined && options.index < DEFAULT_TONE_CYCLE.length
      ? DEFAULT_TONE_CYCLE[options.index]
      : undefined);

  if (tone) {
    switch (tone) {
      case "primary":
        return theme.palette.primary.main;
      case "secondary":
        return theme.palette.secondary.main;
      case "success":
        return theme.palette.success.main;
      case "warning":
        return theme.palette.warning.main;
      case "error":
        return theme.palette.error.main;
      case "info":
        return theme.palette.info.main;
      case "neutral":
        return theme.palette.mode === "dark"
          ? tokens.colors.neutral[400]
          : tokens.colors.neutral[500];
    }
  }

  const idx = (options.index ?? 0) - DEFAULT_TONE_CYCLE.length;
  return EXTRA_PALETTE[((idx % EXTRA_PALETTE.length) + EXTRA_PALETTE.length) % EXTRA_PALETTE.length];
}

function niceNumber(range: number, round: boolean): number {
  if (range <= 0 || !Number.isFinite(range)) {
    return 1;
  }
  const exponent = Math.floor(Math.log10(range));
  const fraction = range / 10 ** exponent;
  let niceFraction: number;

  if (round) {
    if (fraction < 1.5) niceFraction = 1;
    else if (fraction < 3) niceFraction = 2;
    else if (fraction < 7) niceFraction = 5;
    else niceFraction = 10;
  } else {
    if (fraction <= 1) niceFraction = 1;
    else if (fraction <= 2) niceFraction = 2;
    else if (fraction <= 5) niceFraction = 5;
    else niceFraction = 10;
  }

  return niceFraction * 10 ** exponent;
}

/**
 * Computes human-readable axis bounds and evenly spaced tick marks.
 */
export function computeNiceScale(
  rawMin: number,
  rawMax: number,
  maxTicks = 5,
): NiceScale {
  const safeMin = Number.isFinite(rawMin) ? rawMin : 0;
  const safeMax = Number.isFinite(rawMax) ? rawMax : 100;

  let minVal = Math.min(safeMin, safeMax);
  let maxVal = Math.max(safeMin, safeMax);

  if (minVal === maxVal) {
    if (minVal === 0) {
      maxVal = 100;
    } else if (minVal > 0) {
      minVal = 0;
      maxVal = maxVal * 1.2;
    } else {
      maxVal = 0;
    }
  }

  const range = niceNumber(maxVal - minVal, false);
  const step = niceNumber(range / Math.max(1, maxTicks - 1), true);
  const niceMin = Math.floor(minVal / step) * step;
  const niceMax = Math.ceil(maxVal / step) * step;

  const ticks: number[] = [];
  const precision = Math.max(0, -Math.floor(Math.log10(step)) + 2);
  const factor = 10 ** Math.min(precision, 6);

  for (
    let val = niceMin;
    val <= niceMax + step * 0.001;
    val += step
  ) {
    ticks.push(Math.round(val * factor) / factor);
  }

  return {
    min: niceMin,
    max: niceMax,
    step,
    ticks,
  };
}

/**
 * Builds a straight SVG polyline path from points.
 */
export function buildLinearPath(points: ChartPoint[]): string {
  if (points.length === 0) return "";
  return points
    .map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
    .join(" ");
}

/**
 * Builds a monotone cubic Hermite spline path that avoids overshoot between points.
 */
export function buildSmoothPath(points: ChartPoint[]): string {
  const n = points.length;
  if (n === 0) return "";
  if (n === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  if (n === 2) return buildLinearPath(points);

  const slopes: number[] = [];
  const dx: number[] = [];

  for (let i = 0; i < n - 1; i += 1) {
    const deltaX = points[i + 1].x - points[i].x;
    const deltaY = points[i + 1].y - points[i].y;
    dx.push(deltaX);
    slopes.push(deltaX !== 0 ? deltaY / deltaX : 0);
  }

  const tangents: number[] = [slopes[0]];
  for (let i = 1; i < n - 1; i += 1) {
    const m0 = slopes[i - 1];
    const m1 = slopes[i];
    if (m0 * m1 <= 0) {
      tangents.push(0);
    } else {
      const dx0 = dx[i - 1];
      const dx1 = dx[i];
      const common = dx0 + dx1;
      tangents.push(
        common !== 0
          ? (3 * common) / ((common + dx1) / m0 + (common + dx0) / m1)
          : 0,
      );
    }
  }
  tangents.push(slopes[n - 2]);

  const segments = [`M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`];
  for (let i = 0; i < n - 1; i += 1) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const segDx = dx[i] / 3;
    const cp1x = p0.x + segDx;
    const cp1y = p0.y + tangents[i] * segDx;
    const cp2x = p1.x - segDx;
    const cp2y = p1.y - tangents[i + 1] * segDx;
    segments.push(
      `C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    );
  }

  return segments.join(" ");
}

/**
 * Formats numbers compactly for axis tick labels (e.g., 1.2K, 3.4M).
 */
export function formatAxisNumber(
  value: number,
  formatter?: (value: number) => string,
): string {
  if (formatter) return formatter(value);
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(abs % 1_000_000_000 === 0 ? 0 : 1)}B`;
  }
  if (abs >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(abs % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (abs >= 10_000) {
    return `${(value / 1_000).toFixed(abs % 1_000 === 0 ? 0 : 1)}K`;
  }
  if (Number.isInteger(value)) {
    return value.toLocaleString();
  }
  return value.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

/**
 * Formats full numbers for tooltips and value readouts.
 */
export function formatTooltipValue(
  value: number,
  formatter?: (value: number) => string,
): string {
  if (formatter) return formatter(value);
  return value.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

/**
 * Measures container width reactively with ResizeObserver.
 */
export function useContainerWidth(
  ref: RefObject<HTMLElement | null>,
  fallback = 560,
): number {
  const [width, setWidth] = useState(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const measured = el.getBoundingClientRect().width;
      if (measured > 0) {
        setWidth(Math.round(measured));
      }
    };

    update();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return width;
}

/**
 * Converts polar coordinates (0 deg at 12 o'clock, clockwise) into Cartesian coordinates.
 */
export function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleInDegrees: number,
): ChartPoint {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  };
}

/**
 * Builds an SVG arc path from startAngle to endAngle (in degrees, 0 at 12 o'clock).
 */
export function describeArcPath(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
): string {
  const clampedDelta = Math.min(359.999, Math.max(0.001, endAngle - startAngle));
  const start = polarToCartesian(cx, cy, radius, startAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle + clampedDelta);
  const largeArcFlag = clampedDelta > 180 ? "1" : "0";

  return [
    "M",
    start.x.toFixed(2),
    start.y.toFixed(2),
    "A",
    radius.toFixed(2),
    radius.toFixed(2),
    0,
    largeArcFlag,
    1,
    end.x.toFixed(2),
    end.y.toFixed(2),
  ].join(" ");
}

/**
 * Builds an SVG donut/pie wedge path between innerRadius and outerRadius.
 */
export function describeRingSegmentPath(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startAngle: number,
  endAngle: number,
): string {
  const delta = Math.min(359.999, Math.max(0.001, endAngle - startAngle));
  const resolvedEnd = startAngle + delta;
  const largeArc = delta > 180 ? 1 : 0;

  const outerStart = polarToCartesian(cx, cy, outerRadius, startAngle);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, resolvedEnd);

  if (innerRadius <= 0) {
    return [
      `M ${cx.toFixed(2)} ${cy.toFixed(2)}`,
      `L ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
      `A ${outerRadius.toFixed(2)} ${outerRadius.toFixed(2)} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
      "Z",
    ].join(" ");
  }

  const innerEnd = polarToCartesian(cx, cy, innerRadius, resolvedEnd);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startAngle);

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius.toFixed(2)} ${outerRadius.toFixed(2)} 0 ${largeArc} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius.toFixed(2)} ${innerRadius.toFixed(2)} 0 ${largeArc} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}
