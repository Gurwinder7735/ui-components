import type { ReactNode } from "react";
export type ProductCardTone = "primary" | "success" | "warning" | "error" | "neutral";
export interface ProductCardProps {
    title: string;
    subtitle?: string;
    metaText?: string;
    imageUrl?: string;
    secondaryImageUrl?: string;
    priceLabel: string;
    originalPriceLabel?: string;
    discountBadge?: string;
    tagLabel?: string;
    tagTone?: ProductCardTone;
    inStock?: boolean;
    adding?: boolean;
    actionLabel?: string;
    topRightSlot?: ReactNode;
    onOpen?: () => void;
    onAddToCart?: () => void;
}
/**
 * Editorial e-commerce product card supporting hover image preview,
 * pricing comparisons, status badges, and quick add-to-bag CTA.
 */
export declare function ProductCard({ title, subtitle, metaText, imageUrl, secondaryImageUrl, priceLabel, originalPriceLabel, discountBadge, tagLabel, tagTone, inStock, adding, actionLabel, topRightSlot, onOpen, onAddToCart, }: ProductCardProps): import("react").JSX.Element;
//# sourceMappingURL=ProductCard.d.ts.map