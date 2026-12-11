export type AvatarSize = "sm" | "md" | "lg";
export interface AvatarProps {
    name: string;
    src?: string;
    size?: AvatarSize;
}
/**
 * User avatar with automatic initials fallback.
 */
export declare function Avatar({ name, src, size }: AvatarProps): import("react").JSX.Element;
//# sourceMappingURL=Avatar.d.ts.map