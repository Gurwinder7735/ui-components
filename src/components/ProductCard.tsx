"use client";

import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export type ProductCardTone =
  | "primary"
  | "success"
  | "warning"
  | "error"
  | "neutral";

export interface ProductCardProps {
  title: string;
  subtitle?: string;
  metaText?: string;
  imageUrl?: string;
  secondaryImageUrl?: string;
  priceLabel: string;
  originalPriceLabel?: string;
  discountBadge?: string;
  tagLabel?: string;
  tagTone?: ProductCardTone;
  inStock?: boolean;
  adding?: boolean;
  actionLabel?: string;
  topRightSlot?: ReactNode;
  onOpen?: () => void;
  onAddToCart?: () => void;
}

const toneColorMap: Record<
  ProductCardTone,
  "primary" | "success" | "warning" | "error" | "default"
> = {
  primary: "primary",
  success: "success",
  warning: "warning",
  error: "error",
  neutral: "default",
};

/**
 * Editorial e-commerce product card supporting hover image preview,
 * pricing comparisons, status badges, and quick add-to-bag CTA.
 */
export function ProductCard({
  title,
  subtitle,
  metaText,
  imageUrl,
  secondaryImageUrl,
  priceLabel,
  originalPriceLabel,
  discountBadge,
  tagLabel,
  tagTone = "primary",
  inStock = true,
  adding = false,
  actionLabel,
  topRightSlot,
  onOpen,
  onAddToCart,
}: ProductCardProps) {
  const resolvedActionLabel = !inStock
    ? "Out of Stock"
    : actionLabel ?? "Add to Bag";

  return (
    <Box
      component="article"
      sx={(theme) => {
        const isNeumorphic =
          theme.surfaceStyle === "neumorphic" && theme.neumorphic;
        const isClay = theme.surfaceStyle === "clay" && theme.clay;
        const translucent =
          theme.surfaceStyle === "liquid-glass"
            ? theme.liquidGlass
            : theme.surfaceStyle === "glass"
              ? theme.glass
              : undefined;

        return {
          display: "flex",
          flexDirection: "column",
          height: "100%",
          borderRadius: 3,
          overflow: "hidden",
          border: 1,
          borderColor: "divider",
          bgcolor: isNeumorphic
            ? theme.neumorphic!.surface
            : translucent
              ? translucent.surface
              : "background.paper",
          backgroundImage:
            theme.surfaceStyle === "liquid-glass"
              ? theme.liquidGlass?.sheen
              : undefined,
          backdropFilter: translucent?.blur,
          WebkitBackdropFilter: translucent?.blur,
          boxShadow: isNeumorphic
            ? theme.neumorphic!.raisedSm
            : isClay
              ? theme.clay!.claySm
              : translucent
                ? translucent.shadowMd
                : "0 2px 10px rgba(0, 0, 0, 0.04)",
          transition:
            "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, border-color 220ms ease",
          "&:hover": {
            transform: "translateY(-3px)",
            borderColor: "primary.main",
            boxShadow: isNeumorphic
              ? theme.neumorphic!.raisedMd
              : isClay
                ? theme.clay!.clayMd
                : translucent
                  ? translucent.shadowLg
                  : "0 14px 32px rgba(0, 0, 0, 0.12)",
          },
          "&:hover .da-product-primary-img": {
            transform: "scale(1.04)",
          },
          "&:hover .da-product-secondary-img": {
            opacity: 1,
          },
        };
      }}
    >
      <Box
        role={onOpen ? "button" : undefined}
        tabIndex={onOpen ? 0 : undefined}
        aria-label={onOpen ? `View ${title}` : undefined}
        onClick={onOpen}
        onKeyDown={
          onOpen
            ? (event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onOpen();
                }
              }
            : undefined
        }
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "4 / 3",
          overflow: "hidden",
          bgcolor: "action.hover",
          cursor: onOpen ? "pointer" : "default",
        }}
      >
        {imageUrl ? (
          <Box
            component="img"
            src={imageUrl}
            alt={title}
            className="da-product-primary-img"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          />
        ) : (
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "text.disabled",
            }}
          >
            <ShoppingBagOutlinedIcon fontSize="large" />
          </Box>
        )}

        {secondaryImageUrl ? (
          <Box
            component="img"
            src={secondaryImageUrl}
            alt={`${title} alternate view`}
            className="da-product-secondary-img"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              opacity: 0,
              transition: "opacity 280ms ease",
              pointerEvents: "none",
            }}
          />
        ) : null}

        {(tagLabel || discountBadge) ? (
          <Stack
            direction="row"
            spacing={0.75}
            sx={{ position: "absolute", top: 10, left: 10, zIndex: 2 }}
          >
            {tagLabel ? (
              <Chip
                size="small"
                label={tagLabel}
                color={toneColorMap[tagTone]}
                sx={{
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  height: 24,
                  ...(tagTone === "neutral"
                    ? {
                        bgcolor: "rgba(255, 255, 255, 0.92)",
                        color: "#111827",
                      }
                    : {}),
                }}
              />
            ) : null}
            {discountBadge ? (
              <Chip
                size="small"
                label={discountBadge}
                color="success"
                sx={{ fontWeight: 700, fontSize: "0.7rem", height: 24 }}
              />
            ) : null}
          </Stack>
        ) : null}

        {topRightSlot ? (
          <Box
            sx={{ position: "absolute", top: 10, right: 10, zIndex: 2 }}
            onClick={(event) => event.stopPropagation()}
          >
            {topRightSlot}
          </Box>
        ) : null}
      </Box>

      <Stack
        spacing={1}
        sx={{
          p: 2,
          flex: 1,
          justifyContent: "space-between",
        }}
      >
        <Box
          onClick={onOpen}
          sx={{ cursor: onOpen ? "pointer" : "default" }}
        >
          {subtitle ? (
            <Typography
              variant="caption"
              color="primary.main"
              sx={{
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                display: "block",
                mb: 0.4,
              }}
            >
              {subtitle}
            </Typography>
          ) : null}

          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              lineHeight: 1.3,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {title}
          </Typography>

          {metaText ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mt: 0.5 }}
            >
              {metaText}
            </Typography>
          ) : null}
        </Box>

        <Stack spacing={1.25} sx={{ pt: 0.5 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "baseline" }}>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                fontVariantNumeric: "tabular-nums",
                fontSize: "1.05rem",
              }}
            >
              {priceLabel}
            </Typography>
            {originalPriceLabel ? (
              <Typography
                variant="body2"
                color="text.disabled"
                sx={{
                  textDecoration: "line-through",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {originalPriceLabel}
              </Typography>
            ) : null}
          </Stack>

          {onAddToCart ? (
            <Button
              type="button"
              variant={inStock ? "contained" : "outlined"}
              size="small"
              fullWidth
              disabled={!inStock || adding}
              onClick={(event) => {
                event.stopPropagation();
                onAddToCart();
              }}
              startIcon={
                adding ? (
                  <CircularProgress size={14} color="inherit" />
                ) : (
                  <ShoppingBagOutlinedIcon fontSize="small" />
                )
              }
              sx={{ borderRadius: 2, py: 0.85, fontWeight: 700, textTransform: "none" }}
            >
              {resolvedActionLabel}
            </Button>
          ) : null}
        </Stack>
      </Stack>
    </Box>
  );
}
