export declare const typographyTokens: {
    readonly fontFamily: {
        readonly sans: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
        readonly mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
    };
    readonly fontSize: {
        readonly xs: "0.75rem";
        readonly sm: "0.875rem";
        readonly md: "1rem";
        readonly lg: "1.125rem";
        readonly xl: "1.25rem";
        readonly "2xl": "1.5rem";
        readonly "3xl": "1.875rem";
        readonly "4xl": "2.25rem";
        readonly "5xl": "3rem";
    };
    readonly fontWeight: {
        readonly regular: 400;
        readonly medium: 500;
        readonly semibold: 600;
        readonly bold: 700;
    };
    readonly lineHeight: {
        readonly tight: 1.15;
        readonly snug: 1.3;
        readonly normal: 1.55;
        readonly relaxed: 1.65;
    };
};
export type TypographyTokens = typeof typographyTokens;
export type TextVariant = "display-lg" | "display-md" | "h1" | "h2" | "h3" | "h4" | "lead" | "body-lg" | "body" | "body-sm" | "body-strong" | "label" | "caption" | "overline" | "code" | "metric";
export type HeadingVariant = "display-lg" | "display-md" | "h1" | "h2" | "h3" | "h4";
export interface TextVariantSpec {
    fontSize: string;
    fontWeight: number;
    lineHeight: number;
    letterSpacing: string;
    textTransform?: "uppercase" | "none";
    fontFamily: "sans" | "mono";
    fontVariantNumeric?: "tabular-nums";
    defaultElement: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "code";
    description: string;
}
export declare const textVariantTokens: Record<TextVariant, TextVariantSpec>;
//# sourceMappingURL=typography.d.ts.map