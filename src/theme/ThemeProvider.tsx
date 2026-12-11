"use client";

import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { useMemo, type ReactNode } from "react";
import { ToastProvider } from "../components/ToastProvider";
import { createAppTheme, type ThemeMode } from "./createAppTheme";
import type { ProjectThemeConfig, ThemePresetName } from "./presets";

export interface ThemeProviderProps {
  children: ReactNode;
  themeName?: ThemePresetName;
  themeConfig?: ProjectThemeConfig;
  mode?: ThemeMode;
  enableCssBaseline?: boolean;
}

/**
 * Root theme wrapper that configures the project's theme preset or custom config.
 */
export function ThemeProvider({
  children,
  themeName = "ocean",
  themeConfig,
  mode = "light",
  enableCssBaseline = false,
}: ThemeProviderProps) {
  const activeTheme = useMemo(
    () => createAppTheme({ mode, themeName, themeConfig }),
    [mode, themeName, themeConfig],
  );

  return (
    <MuiThemeProvider theme={activeTheme}>
      {enableCssBaseline ? <CssBaseline /> : null}
      <ToastProvider>
        {enableCssBaseline ? (
          <Box
            sx={{
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
              bgcolor: "background.default",
              color: "text.primary",
            }}
          >
            {children}
          </Box>
        ) : (
          children
        )}
      </ToastProvider>
    </MuiThemeProvider>
  );
}
