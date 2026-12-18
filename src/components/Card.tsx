"use client";

import Box from "@mui/material/Box";
import MuiCard from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import { tokens } from "../tokens";

export type CardPadding = "sm" | "md" | "lg";

export interface CardProps {
  title?: string;
  subtitle?: string;
  description?: string;
  elevated?: boolean;
  padding?: CardPadding;
  actions?: ReactNode;
  children?: ReactNode;
}

const paddingMap: Record<CardPadding, number> = {
  sm: 2,
  md: 3,
  lg: 4,
};

/**
 * Minimal-prop surface container backed by MUI Card and theme tokens.
 */
export function Card({
  title,
  subtitle,
  description,
  elevated = false,
  padding = "md",
  actions,
  children,
}: CardProps) {
  const pad = paddingMap[padding];

  return (
    <MuiCard
      elevation={elevated ? 3 : 0}
      sx={(theme) => {
        if (theme.surfaceStyle === "neumorphic" && theme.neumorphic) {
          return {
            boxShadow: elevated
              ? theme.neumorphic.raisedLg
              : theme.neumorphic.raisedMd,
          };
        }
        const translucent =
          theme.surfaceStyle === "liquid-glass"
            ? theme.liquidGlass
            : theme.surfaceStyle === "glass"
              ? theme.glass
              : undefined;
        if (translucent) {
          const isLiquid = theme.surfaceStyle === "liquid-glass";
          return {
            backgroundColor: elevated
              ? translucent.surfaceElevated
              : translucent.surface,
            backgroundImage: isLiquid
              ? elevated
                ? theme.liquidGlass?.sheenElevated
                : theme.liquidGlass?.sheen
              : undefined,
            backdropFilter: translucent.blur,
            WebkitBackdropFilter: translucent.blur,
            boxShadow: elevated ? translucent.shadowLg : translucent.shadowMd,
          };
        }
        if (theme.surfaceStyle === "clay" && theme.clay) {
          return {
            boxShadow: elevated ? theme.clay.clayLg : theme.clay.clayMd,
          };
        }
        const shadows = theme.tokens?.spacing.shadows ?? tokens.spacing.shadows;
        return {
          boxShadow: elevated ? shadows.lg : shadows.sm,
        };
      }}
    >
      <CardContent
        sx={{ p: pad, display: "flex", flexDirection: "column", gap: 1 }}
      >
        {subtitle ? (
          <Typography
            variant="overline"
            color="primary"
            sx={{ fontWeight: 600, letterSpacing: "0.06em" }}
          >
            {subtitle}
          </Typography>
        ) : null}
        {title ? (
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
        ) : null}
        {description ? (
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        ) : null}
        {children ? <Box sx={{ mt: title || description ? 1 : 0 }}>{children}</Box> : null}
      </CardContent>
      {actions ? (
        <CardActions sx={{ px: pad, pb: pad, pt: 0 }}>{actions}</CardActions>
      ) : null}
    </MuiCard>
  );
}
