import { type Theme } from "@mui/material/styles";
import { type DesignTokens } from "../tokens";
import { type NeumorphicTokens, type ThemeSurfaceStyle } from "./neumorphic";
import { type ProjectThemeConfig, type ThemePresetName } from "./presets";
export type ThemeMode = "light" | "dark";
export interface CreateAppThemeOptions {
    mode?: ThemeMode;
    themeName?: ThemePresetName;
    themeConfig?: ProjectThemeConfig;
    surfaceStyle?: ThemeSurfaceStyle;
}
declare module "@mui/material/styles" {
    interface Theme {
        tokens: DesignTokens;
        projectTheme: ProjectThemeConfig;
        surfaceStyle: ThemeSurfaceStyle;
        neumorphic?: NeumorphicTokens;
    }
    interface ThemeOptions {
        tokens?: DesignTokens;
        projectTheme?: ProjectThemeConfig;
        surfaceStyle?: ThemeSurfaceStyle;
        neumorphic?: NeumorphicTokens;
    }
}
/**
 * Builds an MUI Theme backed by design tokens, named or custom project theme config,
 * and optional Soft UI ("neumorphic") surface styling.
 */
export declare function createAppTheme(options?: CreateAppThemeOptions): Theme;
export declare const lightTheme: Theme;
export declare const darkTheme: Theme;
export declare const neumorphicLightTheme: Theme;
export declare const neumorphicDarkTheme: Theme;
//# sourceMappingURL=createAppTheme.d.ts.map