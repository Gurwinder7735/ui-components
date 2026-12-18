import { type ReactNode } from "react";
import { type ThemeMode } from "./createAppTheme";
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
export declare function ThemeProvider({ children, themeName, themeConfig, mode, surfaceStyle, enableCssBaseline, }: ThemeProviderProps): import("react").JSX.Element;
//# sourceMappingURL=ThemeProvider.d.ts.map