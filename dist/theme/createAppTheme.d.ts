import { type Theme } from "@mui/material/styles";
import { type DesignTokens } from "../tokens";
import { type ProjectThemeConfig, type ThemePresetName } from "./presets";
export type ThemeMode = "light" | "dark";
export interface CreateAppThemeOptions {
    mode?: ThemeMode;
    themeName?: ThemePresetName;
    themeConfig?: ProjectThemeConfig;
}
declare module "@mui/material/styles" {
    interface Theme {
        tokens: DesignTokens;
        projectTheme: ProjectThemeConfig;
    }
    interface ThemeOptions {
        tokens?: DesignTokens;
        projectTheme?: ProjectThemeConfig;
    }
}
/**
 * Builds an MUI Theme backed by design tokens and a named or custom project theme config.
 */
export declare function createAppTheme(options?: CreateAppThemeOptions): Theme;
export declare const lightTheme: Theme;
export declare const darkTheme: Theme;
//# sourceMappingURL=createAppTheme.d.ts.map