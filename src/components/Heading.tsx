"use client";

import type { ReactNode } from "react";
import type { HeadingVariant } from "../tokens";
import { Text, type TextAlign } from "./Text";

export type HeadingTone = "default" | "muted" | "primary";
export type HeadingElement = "h1" | "h2" | "h3" | "h4";

export interface HeadingProps {
  children: ReactNode;
  variant?: HeadingVariant;
  tone?: HeadingTone;
  align?: TextAlign;
  as?: HeadingElement;
}

/**
 * Semantic heading component constrained to display and heading variants.
 */
export function Heading({
  children,
  variant = "h2",
  tone = "default",
  align = "left",
  as,
}: HeadingProps) {
  return (
    <Text variant={variant} tone={tone} align={align} as={as}>
      {children}
    </Text>
  );
}
