"use client";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Toolbar from "@mui/material/Toolbar";
import type { ReactNode } from "react";

export interface NavbarLink {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps {
  brand: ReactNode;
  links?: NavbarLink[];
  actions?: ReactNode;
  sticky?: boolean;
  fullWidth?: boolean;
}

/**
 * Top navigation header backed by MUI AppBar and Toolbar.
 */
export function Navbar({
  brand,
  links = [],
  actions,
  sticky = true,
  fullWidth = false,
}: NavbarProps) {
  return (
    <AppBar
      position={sticky ? "sticky" : "static"}
      color="default"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Container maxWidth={fullWidth ? false : "lg"}>
        <Toolbar disableGutters sx={{ gap: 3, justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Box sx={{ fontWeight: 700, fontSize: "1.125rem" }}>{brand}</Box>
            {links.length > 0 ? (
              <Box
                component="nav"
                sx={{ display: { xs: "none", sm: "flex" }, gap: 2.5 }}
              >
                {links.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    underline="none"
                    sx={{
                      fontSize: "0.9375rem",
                      fontWeight: item.active ? 600 : 500,
                      color: item.active ? "primary.main" : "text.secondary",
                      "&:hover": { color: "text.primary" },
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </Box>
            ) : null}
          </Box>
          {actions ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              {actions}
            </Box>
          ) : null}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
