"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import { Fragment, useState } from "react";
import { Avatar } from "./Avatar";
import { ChevronDownIcon } from "./icons";

export type ProfileStatus = "online" | "away" | "busy" | "offline";

export interface ProfileMenuItem {
  label: string;
  description?: string;
  badge?: string;
  tone?: "default" | "danger";
  disabled?: boolean;
  dividerBefore?: boolean;
  onClick: () => void;
}

export interface ProfileMenuProps {
  name: string;
  email?: string;
  role?: string;
  avatarSrc?: string;
  status?: ProfileStatus;
  compact?: boolean;
  items: ProfileMenuItem[];
}

const statusColorMap: Record<ProfileStatus, string> = {
  online: "#16A34A",
  away: "#D97706",
  busy: "#DC2626",
  offline: "#94A3B8",
};

/**
 * Header user profile dropdown with avatar, status indicator, and account actions.
 */
export function ProfileMenu({
  name,
  email,
  role,
  avatarSrc,
  status = "online",
  compact = false,
  items,
}: ProfileMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  return (
    <>
      <Box
        component="button"
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={(event) => setAnchorEl(event.currentTarget)}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1.25,
          px: compact ? 0.75 : 1.25,
          py: 0.5,
          borderRadius: 999,
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          color: "text.primary",
          cursor: "pointer",
          "&:hover": { bgcolor: "action.hover" },
        }}
      >
        <Box sx={{ position: "relative", display: "inline-flex" }}>
          <Avatar name={name} src={avatarSrc} size="sm" />
          <Box
            sx={{
              position: "absolute",
              right: -1,
              bottom: -1,
              width: 10,
              height: 10,
              borderRadius: "50%",
              bgcolor: statusColorMap[status],
              border: "2px solid",
              borderColor: "background.paper",
            }}
          />
        </Box>

        {!compact ? (
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              flexDirection: "column",
              alignItems: "flex-start",
              textAlign: "left",
              lineHeight: 1.2,
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {name}
            </Typography>
            {role ? (
              <Typography variant="caption" color="text.secondary">
                {role}
              </Typography>
            ) : null}
          </Box>
        ) : null}

        <ChevronDownIcon />
      </Box>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: { sx: { minWidth: 240, mt: 1, borderRadius: 2 } },
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {name}
            </Typography>
            {role ? <Chip label={role} size="small" color="primary" /> : null}
          </Box>
          {email ? (
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
              {email}
            </Typography>
          ) : null}
        </Box>

        <Divider />

        {items.map((item, idx) => (
          <Fragment key={`${item.label}-${idx}`}>
            {item.dividerBefore ? <Divider /> : null}
            <MenuItem
              disabled={item.disabled}
              onClick={() => {
                setAnchorEl(null);
                item.onClick();
              }}
              sx={{
                py: 1,
                px: 2,
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
                color: item.tone === "danger" ? "error.main" : undefined,
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  {item.label}
                </Typography>
                {item.description ? (
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                    {item.description}
                  </Typography>
                ) : null}
              </Box>
              {item.badge ? <Chip label={item.badge} size="small" /> : null}
            </MenuItem>
          </Fragment>
        ))}
      </Menu>
    </>
  );
}
