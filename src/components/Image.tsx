"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export type ImageAspectRatio = "auto" | "16/9" | "4/3" | "1/1";
export type ImageFit = "cover" | "contain";
export type ImageRadius = "none" | "sm" | "md" | "lg" | "circle";

export interface ImageProps {
  src: string;
  alt: string;
  aspectRatio?: ImageAspectRatio;
  fit?: ImageFit;
  radius?: ImageRadius;
  caption?: string;
}

const radiusMap: Record<ImageRadius, string> = {
  none: "0px",
  sm: "6px",
  md: "10px",
  lg: "16px",
  circle: "9999px",
};

/**
 * Responsive image frame with aspect-ratio, radius, and optional caption.
 */
export function Image({
  src,
  alt,
  aspectRatio = "auto",
  fit = "cover",
  radius = "md",
  caption,
}: ImageProps) {
  return (
    <Box component="figure" sx={{ m: 0, width: "100%" }}>
      <Box
        component="img"
        src={src}
        alt={alt}
        sx={{
          display: "block",
          width: "100%",
          aspectRatio: aspectRatio === "auto" ? undefined : aspectRatio,
          objectFit: fit,
          borderRadius: radiusMap[radius],
        }}
      />
      {caption ? (
        <Typography
          component="figcaption"
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 0.75 }}
        >
          {caption}
        </Typography>
      ) : null}
    </Box>
  );
}
