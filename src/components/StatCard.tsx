"use client";

import Box from "@mui/material/Box";
import MuiCard from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export type StatChangeTone = "positive" | "negative" | "neutral";

export interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeTone?: StatChangeTone;
  helperText?: string;
}

const changeColorMap: Record<StatChangeTone, string> = {
  positive: "success.main",
  negative: "error.main",
  neutral: "text.secondary",
};

/**
 * Compact KPI metric display card.
 */
export function StatCard({
  label,
  value,
  change,
  changeTone = "neutral",
  helperText,
}: StatCardProps) {
  return (
    <MuiCard elevation={0}>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 0.75 }}>
        <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
          {label}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "baseline", gap: 1.5 }}>
          <Typography
            variant="h4"
            sx={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}
          >
            {value}
          </Typography>
          {change ? (
            <Typography
              variant="caption"
              sx={{
                fontWeight: 600,
                fontVariantNumeric: "tabular-nums",
                color: changeColorMap[changeTone],
              }}
            >
              {change}
            </Typography>
          ) : null}
        </Box>
        {helperText ? (
          <Typography variant="caption" color="text.secondary">
            {helperText}
          </Typography>
        ) : null}
      </CardContent>
    </MuiCard>
  );
}
