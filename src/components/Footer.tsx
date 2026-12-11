"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterProps {
  brand?: ReactNode;
  description?: string;
  columns?: FooterColumn[];
  copyright?: string;
  fullWidth?: boolean;
}

/**
 * Multi-column website footer styled from active theme tokens.
 */
export function Footer({
  brand,
  description,
  columns = [],
  copyright,
  fullWidth = false,
}: FooterProps) {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "background.paper",
        borderTop: 1,
        borderColor: "divider",
        py: 5,
      }}
    >
      <Container maxWidth={fullWidth ? false : "lg"}>
        <Box
          sx={{
            display: "grid",
            gap: 4,
            gridTemplateColumns: {
              xs: "1fr",
              md: columns.length > 0 ? "1.4fr repeat(auto-fit, minmax(140px, 1fr))" : "1fr",
            },
          }}
        >
          {brand || description ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {brand ? (
                <Box sx={{ fontWeight: 700, fontSize: "1.125rem" }}>
                  {brand}
                </Box>
              ) : null}
              {description ? (
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
                  {description}
                </Typography>
              ) : null}
            </Box>
          ) : null}

          {columns.map((column) => (
            <Box
              key={column.title}
              sx={{ display: "flex", flexDirection: "column", gap: 1 }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {column.title}
              </Typography>
              {column.links.map((link) => (
                <Link
                  key={link.href + link.label}
                  href={link.href}
                  underline="hover"
                  color="text.secondary"
                  sx={{ fontSize: "0.875rem" }}
                >
                  {link.label}
                </Link>
              ))}
            </Box>
          ))}
        </Box>

        {copyright ? (
          <>
            <Divider sx={{ my: 3 }} />
            <Typography variant="caption" color="text.secondary">
              {copyright}
            </Typography>
          </>
        ) : null}
      </Container>
    </Box>
  );
}
