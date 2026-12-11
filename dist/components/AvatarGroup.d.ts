import type { AvatarSize } from "./Avatar";
export interface AvatarGroupItem {
    name: string;
    src?: string;
}
export interface AvatarGroupProps {
    avatars: AvatarGroupItem[];
    max?: number;
    size?: AvatarSize;
}
/**
 * Stacked overlapping avatar group for teams and collaborators.
 */
export declare function AvatarGroup({ avatars, max, size, }: AvatarGroupProps): import("react").JSX.Element;
//# sourceMappingURL=AvatarGroup.d.ts.map