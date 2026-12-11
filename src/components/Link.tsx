"use client";

import MuiLink from "@mui/material/Link";
import type { ReactNode } from "react";

export interface LinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  underline?: "none" | "hover" | "always";
}

/**
 * Theme-styled hyperlink wrapper.
 */
export function Link({
  href,
  children,
  external = false,
  underline = "hover",
}: LinkProps) {
  return (
    <MuiLink
      href={href}
      underline={underline}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
    </MuiLink>
  );
}
