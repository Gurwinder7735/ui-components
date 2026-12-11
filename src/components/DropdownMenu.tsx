"use client";

import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useState, type ReactNode } from "react";

export interface DropdownMenuItem {
  label: string;
  onClick: () => void;
  tone?: "default" | "danger";
  disabled?: boolean;
}

export interface DropdownMenuProps {
  trigger: ReactNode;
  items: DropdownMenuItem[];
}

/**
 * Click-triggered action menu backed by MUI Menu.
 */
export function DropdownMenu({ trigger, items }: DropdownMenuProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  return (
    <>
      <Box
        component="span"
        sx={{ display: "inline-flex" }}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        {trigger}
      </Box>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        {items.map((item, idx) => (
          <MenuItem
            key={`${item.label}-${idx}`}
            disabled={item.disabled}
            sx={item.tone === "danger" ? { color: "error.main" } : undefined}
            onClick={() => {
              setAnchorEl(null);
              item.onClick();
            }}
          >
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
