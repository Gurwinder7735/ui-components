export type ThemeRadiusPreset = "sharp" | "rounded" | "pill";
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
    fontFamily?: string;
}
export type ThemePresetName = "ocean" | "emerald" | "sunset" | "violet" | "slate";
/**
 * Helper for defining a typed project theme configuration.
 */
export declare function defineProjectTheme(config: ProjectThemeConfig): ProjectThemeConfig;
export declare const themePresets: Record<ThemePresetName, ProjectThemeConfig>;
//# sourceMappingURL=presets.d.ts.map