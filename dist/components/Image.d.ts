export type ImageAspectRatio = "auto" | "16/9" | "4/3" | "1/1";
export type ImageFit = "cover" | "contain";
export type ImageRadius = "none" | "sm" | "md" | "lg" | "circle";
export interface ImageProps {
    src: string;
    alt: string;
    aspectRatio?: ImageAspectRatio;
    fit?: ImageFit;
    radius?: ImageRadius;
    caption?: string;
}
/**
 * Responsive image frame with aspect-ratio, radius, and optional caption.
 */
export declare function Image({ src, alt, aspectRatio, fit, radius, caption, }: ImageProps): import("react").JSX.Element;
//# sourceMappingURL=Image.d.ts.map