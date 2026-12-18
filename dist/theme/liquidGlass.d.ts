export interface LiquidGlassTokens {
    canvas: string;
    backdrop: string;
    surface: string;
    surfaceElevated: string;
    surfaceSubtle: string;
    sheen: string;
    sheenElevated: string;
    border: string;
    borderSubtle: string;
    blur: string;
    blurStrong: string;
    shadowSm: string;
    shadowMd: string;
    shadowLg: string;
    pillShadow: string;
}
/**
 * Returns light or dark Liquid Glass optical tokens (clear refractive lenses,
 * diagonal specular sheen, asymmetric rim lighting, and vibrant aurora backdrop).
 */
export declare function getLiquidGlassTokens(mode: "light" | "dark", primaryColor: string, secondaryColor: string): LiquidGlassTokens;
//# sourceMappingURL=liquidGlass.d.ts.map