"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export type TimelineTone = "neutral" | "primary" | "success" | "warning" | "error";

export interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  timestamp?: string;
  tone?: TimelineTone;
}

export interface TimelineProps {
  items: TimelineItem[];
}

const dotColorMap: Record<TimelineTone, string> = {
  neutral: "text.disabled",
  primary: "primary.main",
  success: "success.main",
  warning: "warning.main",
  error: "error.main",
};

/**
 * Vertical chronological timeline for activity logs, orders, and milestones.
 */
export function Timeline({ items }: TimelineProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <Box key={item.id} sx={{ display: "flex", gap: 2 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  mt: 0.75,
                  bgcolor: dotColorMap[item.tone ?? "primary"],
                  flexShrink: 0,
                }}
              />
              {!isLast ? (
                <Box
                  sx={{
                    width: 2,
                    flex: 1,
                    minHeight: 28,
                    bgcolor: "divider",
                    my: 0.5,
                  }}
                />
              ) : null}
            </Box>

            <Box sx={{ pb: isLast ? 0 : 2.5, flex: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {item.title}
                </Typography>
                {item.timestamp ? (
                  <Typography variant="caption" color="text.secondary">
                    {item.timestamp}
                  </Typography>
                ) : null}
              </Box>
              {item.description ? (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                  {item.description}
                </Typography>
              ) : null}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
