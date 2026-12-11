"use client";

import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import {
  textVariantTokens,
  typographyTokens,
  type TextVariant,
} from "../tokens";

export type TextTone =
  | "default"
  | "muted"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "error";

export type TextAlign = "left" | "center" | "right";
export type TextElement = "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "code";

export interface TextProps {
  children: ReactNode;
  variant?: TextVariant;
  tone?: TextTone;
  align?: TextAlign;
  truncate?: boolean;
  as?: TextElement;
}

const toneMap: Record<TextTone, string> = {
  default: "text.primary",
  muted: "text.secondary",
  primary: "primary.main",
  secondary: "secondary.main",
  success: "success.main",
  warning: "warning.main",
  error: "error.main",
};

/**
 * Encapsulated typography primitive driven strictly by design-system variants.
 */
export function Text({
  children,
  variant = "body",
  tone = "default",
  align = "left",
  truncate = false,
  as,
}: TextProps) {
  const spec = textVariantTokens[variant];
  const component = as ?? spec.defaultElement;

  return (
    <Typography
      component={component}
      align={align}
      noWrap={truncate}
      sx={(theme) => {
        const variantSpec = theme.tokens?.textVariants[variant] ?? spec;
        const monoFont =
          theme.tokens?.typography.fontFamily.mono ??
          typographyTokens.fontFamily.mono;

        return {
          margin: 0,
          color: toneMap[tone],
          fontSize: variantSpec.fontSize,
          fontWeight: variantSpec.fontWeight,
          lineHeight: variantSpec.lineHeight,
          letterSpacing: variantSpec.letterSpacing,
          textTransform: variantSpec.textTransform ?? "none",
          fontVariantNumeric: variantSpec.fontVariantNumeric,
          fontFamily:
            variantSpec.fontFamily === "mono"
              ? monoFont
              : theme.typography.fontFamily,
          ...(variant === "code"
            ? {
                px: 0.75,
                py: 0.25,
                borderRadius: 1,
                bgcolor: "action.hover",
              }
            : null),
        };
      }}
    >
      {children}
    </Typography>
  );
}
