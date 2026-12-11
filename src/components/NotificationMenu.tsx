"use client";

import MuiBadge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import { Fragment, useState } from "react";
import { BellIcon } from "./icons";

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  unread?: boolean;
  onClick?: () => void;
}

export interface NotificationMenuProps {
  items: NotificationItem[];
  onMarkAllRead?: () => void;
  onClear?: () => void;
  emptyMessage?: string;
}

/**
 * Header notification bell popover with unread badge and quick actions.
 */
export function NotificationMenu({
  items,
  onMarkAllRead,
  onClear,
  emptyMessage = "You are all caught up.",
}: NotificationMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const unreadCount = items.filter((item) => item.unread).length;

  return (
    <>
      <IconButton
        aria-label="Notifications"
        onClick={(event) => setAnchorEl(event.currentTarget)}
        size="small"
        sx={{ border: 1, borderColor: "divider", borderRadius: 2 }}
      >
        <MuiBadge badgeContent={unreadCount} color="error">
          <BellIcon />
        </MuiBadge>
      </IconButton>

      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: { sx: { width: { xs: 300, sm: 360 }, mt: 1, borderRadius: 2 } },
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            Notifications {unreadCount > 0 ? `(${unreadCount})` : ""}
          </Typography>
          <Box sx={{ display: "flex", gap: 0.5 }}>
            {onMarkAllRead && unreadCount > 0 ? (
              <Button size="small" variant="text" onClick={onMarkAllRead}>
                Mark all read
              </Button>
            ) : null}
            {onClear && items.length > 0 ? (
              <Button size="small" variant="text" onClick={onClear}>
                Clear
              </Button>
            ) : null}
          </Box>
        </Box>

        <Divider />

        {items.length === 0 ? (
          <Box sx={{ p: 3, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              {emptyMessage}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ maxHeight: 340, overflowY: "auto" }}>
            {items.map((item, idx) => (
              <Fragment key={item.id}>
                <Box
                  onClick={() => {
                    item.onClick?.();
                    setAnchorEl(null);
                  }}
                  sx={{
                    px: 2,
                    py: 1.5,
                    cursor: item.onClick ? "pointer" : "default",
                    bgcolor: item.unread ? "action.hover" : "transparent",
                    "&:hover": item.onClick ? { bgcolor: "action.selected" } : undefined,
                    display: "flex",
                    gap: 1.25,
                    alignItems: "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      mt: 0.75,
                      flexShrink: 0,
                      bgcolor: item.unread ? "primary.main" : "transparent",
                    }}
                  />
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.timestamp}
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
                      {item.message}
                    </Typography>
                  </Box>
                </Box>
                {idx < items.length - 1 ? <Divider /> : null}
              </Fragment>
            ))}
          </Box>
        )}
      </Popover>
    </>
  );
}
