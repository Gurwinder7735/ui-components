export interface ClayTokens {
    canvas: string;
    backdrop: string;
    surface: string;
    surfaceSoft: string;
    border: string;
    claySm: string;
    clayMd: string;
    clayLg: string;
    clayPressed: string;
    clayPrimaryButton: string;
    clayInput: string;
}
/**
 * Returns light or dark Claymorphism tokens (inflated 3D matte clay surfaces
 * with outer drop shadow + inner top-left highlight + inner bottom-right shading).
 */
export declare function getClayTokens(mode: "light" | "dark", primaryColor: string, secondaryColor: string): ClayTokens;
//# sourceMappingURL=clay.d.ts.map