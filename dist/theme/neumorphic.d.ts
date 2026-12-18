export type ThemeSurfaceStyle = "default" | "neumorphic" | "glass" | "liquid-glass" | "clay";
export interface NeumorphicTokens {
    surface: string;
    highlight: string;
    shadow: string;
    border: string;
    raisedSm: string;
    raisedMd: string;
    raisedLg: string;
    inset: string;
    insetSm: string;
}
/**
 * Returns light or dark Soft UI / Neumorphic surface and dual-shadow tokens.
 */
export declare function getNeumorphicTokens(mode: "light" | "dark"): NeumorphicTokens;
//# sourceMappingURL=neumorphic.d.ts.map