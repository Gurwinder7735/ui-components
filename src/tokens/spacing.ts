export const spacingTokens = {
  unit: 8,
  scale: {
    0: "0px",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    5: "20px",
    6: "24px",
    8: "32px",
    10: "40px",
    12: "48px",
  },
  radii: {
    none: 0,
    sm: 6,
    md: 10,
    lg: 14,
    pill: 9999,
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(15, 23, 42, 0.06)",
    md: "0 4px 12px -2px rgba(15, 23, 42, 0.10)",
    lg: "0 12px 24px -4px rgba(15, 23, 42, 0.14)",
  },
} as const;

export type SpacingTokens = typeof spacingTokens;
