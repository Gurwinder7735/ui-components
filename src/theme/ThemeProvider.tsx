"use client";

import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { useMemo, type ReactNode } from "react";
import { ToastProvider } from "../components/ToastProvider";
import { createAppTheme, type ThemeMode } from "./createAppTheme";
import type { ThemeSurfaceStyle } from "./neumorphic";
import type { ProjectThemeConfig, ThemePresetName } from "./presets";

export interface ThemeProviderProps {
  children: ReactNode;
  themeName?: ThemePresetName;
  themeConfig?: ProjectThemeConfig;
  mode?: ThemeMode;
  surfaceStyle?: ThemeSurfaceStyle;
  enableCssBaseline?: boolean;
}

/**
 * Root theme wrapper that configures the project's theme preset, surfaceStyle,
 * LocalizationProvider, and ToastProvider.
 */
export function ThemeProvider({
  children,
  themeName = "ocean",
  themeConfig,
  mode = "light",
  surfaceStyle,
  enableCssBaseline = false,
}: ThemeProviderProps) {
  const activeTheme = useMemo(
    () => createAppTheme({ mode, themeName, themeConfig, surfaceStyle }),
    [mode, themeName, themeConfig, surfaceStyle],
  );

  const activeBackdrop =
    activeTheme.surfaceStyle === "liquid-glass" && activeTheme.liquidGlass
      ? activeTheme.liquidGlass.backdrop
      : activeTheme.surfaceStyle === "glass" && activeTheme.glass
        ? activeTheme.glass.backdrop
        : activeTheme.surfaceStyle === "clay" && activeTheme.clay
          ? activeTheme.clay.backdrop
          : undefined;

  return (
    <MuiThemeProvider theme={activeTheme}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        {enableCssBaseline ? <CssBaseline /> : null}
        <ToastProvider>
          {enableCssBaseline ? (
            <Box
              sx={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.default",
                backgroundImage: activeBackdrop,
                backgroundAttachment: activeBackdrop ? "fixed" : undefined,
                color: "text.primary",
              }}
            >
              {children}
            </Box>
          ) : (
            children
          )}
        </ToastProvider>
      </LocalizationProvider>
    </MuiThemeProvider>
  );
}
