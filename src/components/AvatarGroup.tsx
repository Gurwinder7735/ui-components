"use client";

import MuiAvatar from "@mui/material/Avatar";
import MuiAvatarGroup from "@mui/material/AvatarGroup";
import type { AvatarSize } from "./Avatar";

export interface AvatarGroupItem {
  name: string;
  src?: string;
}

export interface AvatarGroupProps {
  avatars: AvatarGroupItem[];
  max?: number;
  size?: AvatarSize;
}

const sizeMap: Record<AvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 52,
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Stacked overlapping avatar group for teams and collaborators.
 */
export function AvatarGroup({
  avatars,
  max = 4,
  size = "md",
}: AvatarGroupProps) {
  const dim = sizeMap[size];

  return (
    <MuiAvatarGroup
      max={max}
      sx={{
        justifyContent: "flex-end",
        "& .MuiAvatar-root": {
          width: dim,
          height: dim,
          fontSize: size === "sm" ? "0.75rem" : "0.875rem",
        },
      }}
    >
      {avatars.map((item, idx) => (
        <MuiAvatar
          key={`${item.name}-${idx}`}
          src={item.src}
          alt={item.name}
          sx={{ bgcolor: "primary.main", color: "primary.contrastText" }}
        >
          {initials(item.name)}
        </MuiAvatar>
      ))}
    </MuiAvatarGroup>
  );
}
