import { type TextVariant, type TextVariantSpec } from "../tokens";
import type { ThemeSurfaceStyle } from "./neumorphic";
export type ThemeRadiusPreset = "sharp" | "rounded" | "pill";
export interface ProjectThemeTypography {
    /** Base font family override (defaults to `tokens.typography.fontFamily.sans`). */
    fontFamily?: string;
    /**
     * Per-variant overrides merged onto the design-system text variants.
     * Read by `Heading` / `Text` through `theme.tokens.textVariants`.
     */
    textVariants?: Partial<Record<TextVariant, Partial<TextVariantSpec>>>;
}
export interface ProjectThemeConfig {
    name: string;
    colors: {
        primary: string;
        primaryDarkMode?: string;
        primaryHover?: string;
        primaryContrast?: string;
        secondary: string;
        secondaryDarkMode?: string;
        secondaryHover?: string;
        secondaryContrast?: string;
        backgroundLight?: string;
        surfaceLight?: string;
        backgroundDark?: string;
        surfaceDark?: string;
    };
    radius?: ThemeRadiusPreset;
    surfaceStyle?: ThemeSurfaceStyle;
    fontFamily?: string;
    typography?: ProjectThemeTypography;
}
export type ThemePresetName = "ocean" | "emerald" | "sunset" | "violet" | "slate";
/**
 * Helper for defining a typed project theme configuration.
 */
export declare function defineProjectTheme(config: ProjectThemeConfig): ProjectThemeConfig;
export declare const themePresets: Record<ThemePresetName, ProjectThemeConfig>;
//# sourceMappingURL=presets.d.ts.map