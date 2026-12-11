"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { tokens } from "../tokens";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showCopy?: boolean;
}

/**
 * Multi-line formatted code block with optional header and copy button.
 */
export function CodeBlock({
  code,
  language,
  title,
  showCopy = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
      {title || language || showCopy ? (
        <Box
          sx={{
            px: 2,
            py: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: 1,
            borderColor: "divider",
            bgcolor: "action.hover",
          }}
        >
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
            {title ?? language ?? "Code"}
          </Typography>
          {showCopy ? (
            <Button size="small" variant="text" onClick={handleCopy}>
              {copied ? "Copied" : "Copy"}
            </Button>
          ) : null}
        </Box>
      ) : null}
      <Box
        component="pre"
        sx={{
          m: 0,
          p: 2,
          overflowX: "auto",
          fontFamily: tokens.typography.fontFamily.mono,
          fontSize: "0.8125rem",
          lineHeight: 1.6,
        }}
      >
        <code>{code}</code>
      </Box>
    </Paper>
  );
}
