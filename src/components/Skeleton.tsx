"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import MuiSkeleton from "@mui/material/Skeleton";

export type SkeletonVariant =
  | "text"
  | "rect"
  | "circle"
  | "paragraph"
  | "card"
  | "table"
  | "list"
  | "stats"
  | "profile";

export interface SkeletonProps {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
  lines?: number;
  rows?: number;
  columns?: number;
  count?: number;
  animated?: boolean;
}

/**
 * Loading placeholder supporting primitive shapes and composite layout presets.
 */
export function Skeleton({
  variant = "rect",
  width = "100%",
  height = 20,
  lines = 3,
  rows = 5,
  columns = 4,
  count = 3,
  animated = true,
}: SkeletonProps) {
  const animation = animated ? "wave" : false;

  if (variant === "paragraph") {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1, width }}>
        {Array.from({ length: lines }).map((_, idx) => (
          <MuiSkeleton
            key={idx}
            variant="text"
            animation={animation}
            height={18}
            width={idx === lines - 1 ? "68%" : "100%"}
          />
        ))}
      </Box>
    );
  }

  if (variant === "profile") {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, width }}>
        <MuiSkeleton
          variant="circular"
          animation={animation}
          width={44}
          height={44}
        />
        <Box sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 0.5 }}>
          <MuiSkeleton variant="text" animation={animation} width="45%" height={20} />
          <MuiSkeleton variant="text" animation={animation} width="70%" height={16} />
        </Box>
      </Box>
    );
  }

  if (variant === "stats") {
    return (
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: `repeat(${Math.min(count, 4)}, minmax(0, 1fr))`,
          },
          width,
        }}
      >
        {Array.from({ length: count }).map((_, idx) => (
          <Paper key={idx} variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
            <MuiSkeleton variant="text" animation={animation} width="55%" height={16} />
            <MuiSkeleton variant="text" animation={animation} width="40%" height={36} sx={{ my: 0.5 }} />
            <MuiSkeleton variant="text" animation={animation} width="70%" height={14} />
          </Paper>
        ))}
      </Box>
    );
  }

  if (variant === "card") {
    return (
      <Box
        sx={{
          display: "grid",
          gap: 2.5,
          gridTemplateColumns: {
            xs: "1fr",
            sm: count > 1 ? "repeat(2, minmax(0, 1fr))" : "1fr",
            md: count >= 3 ? "repeat(3, minmax(0, 1fr))" : count === 2 ? "repeat(2, minmax(0, 1fr))" : "1fr",
          },
          width,
        }}
      >
        {Array.from({ length: count }).map((_, idx) => (
          <Paper key={idx} variant="outlined" sx={{ p: 2.5, borderRadius: 2.5 }}>
            <MuiSkeleton
              variant="rounded"
              animation={animation}
              height={130}
              sx={{ mb: 2 }}
            />
            <MuiSkeleton variant="text" animation={animation} width="65%" height={24} />
            <MuiSkeleton variant="text" animation={animation} width="95%" height={18} />
            <MuiSkeleton variant="text" animation={animation} width="75%" height={18} />
          </Paper>
        ))}
      </Box>
    );
  }

  if (variant === "list") {
    return (
      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden", width }}>
        {Array.from({ length: count }).map((_, idx) => (
          <Box
            key={idx}
            sx={{
              px: 2,
              py: 1.5,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              borderBottom: idx < count - 1 ? 1 : 0,
              borderColor: "divider",
            }}
          >
            <MuiSkeleton variant="circular" animation={animation} width={36} height={36} />
            <Box sx={{ flex: 1 }}>
              <MuiSkeleton variant="text" animation={animation} width="40%" height={20} />
              <MuiSkeleton variant="text" animation={animation} width="65%" height={16} />
            </Box>
            <MuiSkeleton variant="rounded" animation={animation} width={56} height={22} />
          </Box>
        ))}
      </Paper>
    );
  }

  if (variant === "table") {
    return (
      <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden", width }}>
        <Box
          sx={{
            px: 2,
            py: 1.5,
            borderBottom: 1,
            borderColor: "divider",
            display: "grid",
            gap: 2,
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: columns }).map((_, idx) => (
            <MuiSkeleton key={idx} variant="text" animation={animation} width="70%" height={20} />
          ))}
        </Box>
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <Box
            key={rowIdx}
            sx={{
              px: 2,
              py: 1.5,
              borderBottom: rowIdx < rows - 1 ? 1 : 0,
              borderColor: "divider",
              display: "grid",
              gap: 2,
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: columns }).map((__, colIdx) => (
              <MuiSkeleton key={colIdx} variant="text" animation={animation} height={18} />
            ))}
          </Box>
        ))}
      </Paper>
    );
  }

  const primitiveMap = {
    text: "text",
    rect: "rounded",
    circle: "circular",
  } as const;

  return (
    <MuiSkeleton
      variant={primitiveMap[variant]}
      animation={animation}
      width={width}
      height={height}
    />
  );
}
