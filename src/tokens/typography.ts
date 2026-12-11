export const typographyTokens = {
  fontFamily: {
    sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  },
  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    md: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
    "5xl": "3rem",
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.15,
    snug: 1.3,
    normal: 1.55,
    relaxed: 1.65,
  },
} as const;

export type TypographyTokens = typeof typographyTokens;

export type TextVariant =
  | "display-lg"
  | "display-md"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "lead"
  | "body-lg"
  | "body"
  | "body-sm"
  | "body-strong"
  | "label"
  | "caption"
  | "overline"
  | "code"
  | "metric";

export type HeadingVariant =
  | "display-lg"
  | "display-md"
  | "h1"
  | "h2"
  | "h3"
  | "h4";

export interface TextVariantSpec {
  fontSize: string;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: string;
  textTransform?: "uppercase" | "none";
  fontFamily: "sans" | "mono";
  fontVariantNumeric?: "tabular-nums";
  defaultElement: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "code";
  description: string;
}

export const textVariantTokens: Record<TextVariant, TextVariantSpec> = {
  "display-lg": {
    fontSize: typographyTokens.fontSize["5xl"],
    fontWeight: typographyTokens.fontWeight.bold,
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    fontFamily: "sans",
    defaultElement: "h1",
    description: "Hero marketing headline",
  },
  "display-md": {
    fontSize: typographyTokens.fontSize["4xl"],
    fontWeight: typographyTokens.fontWeight.bold,
    lineHeight: typographyTokens.lineHeight.tight,
    letterSpacing: "-0.025em",
    fontFamily: "sans",
    defaultElement: "h1",
    description: "Feature or sub-hero headline",
  },
  h1: {
    fontSize: typographyTokens.fontSize["3xl"],
    fontWeight: typographyTokens.fontWeight.bold,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
    fontFamily: "sans",
    defaultElement: "h1",
    description: "Primary page title",
  },
  h2: {
    fontSize: typographyTokens.fontSize["2xl"],
    fontWeight: typographyTokens.fontWeight.semibold,
    lineHeight: 1.25,
    letterSpacing: "-0.015em",
    fontFamily: "sans",
    defaultElement: "h2",
    description: "Major section heading",
  },
  h3: {
    fontSize: typographyTokens.fontSize.xl,
    fontWeight: typographyTokens.fontWeight.semibold,
    lineHeight: typographyTokens.lineHeight.snug,
    letterSpacing: "-0.01em",
    fontFamily: "sans",
    defaultElement: "h3",
    description: "Subsection heading",
  },
  h4: {
    fontSize: typographyTokens.fontSize.lg,
    fontWeight: typographyTokens.fontWeight.semibold,
    lineHeight: 1.35,
    letterSpacing: "-0.005em",
    fontFamily: "sans",
    defaultElement: "h4",
    description: "Card or group heading",
  },
  lead: {
    fontSize: typographyTokens.fontSize.lg,
    fontWeight: typographyTokens.fontWeight.regular,
    lineHeight: typographyTokens.lineHeight.relaxed,
    letterSpacing: "0em",
    fontFamily: "sans",
    defaultElement: "p",
    description: "Introductory or hero subtitle copy",
  },
  "body-lg": {
    fontSize: "1.0625rem",
    fontWeight: typographyTokens.fontWeight.regular,
    lineHeight: typographyTokens.lineHeight.relaxed,
    letterSpacing: "0em",
    fontFamily: "sans",
    defaultElement: "p",
    description: "Large editorial paragraph",
  },
  body: {
    fontSize: typographyTokens.fontSize.md,
    fontWeight: typographyTokens.fontWeight.regular,
    lineHeight: typographyTokens.lineHeight.normal,
    letterSpacing: "0em",
    fontFamily: "sans",
    defaultElement: "p",
    description: "Standard UI and article paragraph",
  },
  "body-sm": {
    fontSize: typographyTokens.fontSize.sm,
    fontWeight: typographyTokens.fontWeight.regular,
    lineHeight: 1.5,
    letterSpacing: "0em",
    fontFamily: "sans",
    defaultElement: "p",
    description: "Compact body, helper copy, or table cells",
  },
  "body-strong": {
    fontSize: typographyTokens.fontSize.md,
    fontWeight: typographyTokens.fontWeight.semibold,
    lineHeight: 1.5,
    letterSpacing: "0em",
    fontFamily: "sans",
    defaultElement: "p",
    description: "Emphasized body text or list item title",
  },
  label: {
    fontSize: typographyTokens.fontSize.sm,
    fontWeight: typographyTokens.fontWeight.medium,
    lineHeight: 1.4,
    letterSpacing: "0em",
    fontFamily: "sans",
    defaultElement: "span",
    description: "Form field labels and UI control text",
  },
  caption: {
    fontSize: typographyTokens.fontSize.xs,
    fontWeight: typographyTokens.fontWeight.regular,
    lineHeight: 1.4,
    letterSpacing: "0.01em",
    fontFamily: "sans",
    defaultElement: "span",
    description: "Metadata, timestamps, and footnotes",
  },
  overline: {
    fontSize: typographyTokens.fontSize.xs,
    fontWeight: typographyTokens.fontWeight.semibold,
    lineHeight: 1.3,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    fontFamily: "sans",
    defaultElement: "span",
    description: "Eyebrow or category kicker above headings",
  },
  code: {
    fontSize: "0.8125rem",
    fontWeight: typographyTokens.fontWeight.medium,
    lineHeight: 1.45,
    letterSpacing: "0em",
    fontFamily: "mono",
    defaultElement: "code",
    description: "Inline monospace tokens, IDs, or code snippets",
  },
  metric: {
    fontSize: "2rem",
    fontWeight: typographyTokens.fontWeight.bold,
    lineHeight: typographyTokens.lineHeight.tight,
    letterSpacing: "-0.02em",
    fontFamily: "sans",
    fontVariantNumeric: "tabular-nums",
    defaultElement: "span",
    description: "Tabular KPI or dashboard numeric value",
  },
};
