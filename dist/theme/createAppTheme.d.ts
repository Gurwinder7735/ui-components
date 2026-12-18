import { type Theme } from "@mui/material/styles";
import { type DesignTokens } from "../tokens";
import { type ClayTokens } from "./clay";
import { type GlassTokens } from "./glass";
import { type LiquidGlassTokens } from "./liquidGlass";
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
        glass?: GlassTokens;
        liquidGlass?: LiquidGlassTokens;
        clay?: ClayTokens;
    }
    interface ThemeOptions {
        tokens?: DesignTokens;
        projectTheme?: ProjectThemeConfig;
        surfaceStyle?: ThemeSurfaceStyle;
        neumorphic?: NeumorphicTokens;
        glass?: GlassTokens;
        liquidGlass?: LiquidGlassTokens;
        clay?: ClayTokens;
    }
}
/**
 * Builds an MUI Theme backed by design tokens, named or custom project theme config,
 * and optional surface styling ("default", "neumorphic", or "glass").
 */
export declare function createAppTheme(options?: CreateAppThemeOptions): Theme;
export declare const lightTheme: Theme;
export declare const darkTheme: Theme;
export declare const neumorphicLightTheme: Theme;
export declare const neumorphicDarkTheme: Theme;
export declare const glassLightTheme: Theme;
export declare const glassDarkTheme: Theme;
export declare const liquidGlassLightTheme: Theme;
export declare const liquidGlassDarkTheme: Theme;
export declare const clayLightTheme: Theme;
export declare const clayDarkTheme: Theme;
//# sourceMappingURL=createAppTheme.d.ts.map