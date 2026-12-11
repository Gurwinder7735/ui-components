"use client";

import MuiAvatar from "@mui/material/Avatar";

export type AvatarSize = "sm" | "md" | "lg";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: AvatarSize;
}

const sizeMap: Record<AvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 56,
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * User avatar with automatic initials fallback.
 */
export function Avatar({ name, src, size = "md" }: AvatarProps) {
  const dimension = sizeMap[size];

  return (
    <MuiAvatar
      src={src}
      alt={name}
      sx={{
        width: dimension,
        height: dimension,
        fontSize: size === "sm" ? "0.75rem" : size === "lg" ? "1.125rem" : "0.875rem",
        fontWeight: 600,
        bgcolor: "primary.main",
        color: "primary.contrastText",
      }}
    >
      {getInitials(name)}
    </MuiAvatar>
  );
}
