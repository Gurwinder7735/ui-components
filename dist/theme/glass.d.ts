export interface GlassTokens {
    canvas: string;
    backdrop: string;
    surface: string;
    surfaceElevated: string;
    surfaceSubtle: string;
    border: string;
    borderSubtle: string;
    blur: string;
    blurStrong: string;
    shadowSm: string;
    shadowMd: string;
    shadowLg: string;
}
/**
 * Returns light or dark Glassmorphism tokens tinted by the active theme's primary and secondary colors.
 */
export declare function getGlassTokens(mode: "light" | "dark", primaryColor: string, secondaryColor: string): GlassTokens;
//# sourceMappingURL=glass.d.ts.map