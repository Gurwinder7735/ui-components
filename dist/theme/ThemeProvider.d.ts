import { type ReactNode } from "react";
import { type ThemeMode } from "./createAppTheme";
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
export declare function ThemeProvider({ children, themeName, themeConfig, mode, enableCssBaseline, }: ThemeProviderProps): import("react").JSX.Element;
//# sourceMappingURL=ThemeProvider.d.ts.map