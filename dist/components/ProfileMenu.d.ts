export type ProfileStatus = "online" | "away" | "busy" | "offline";
export interface ProfileMenuItem {
    label: string;
    description?: string;
    badge?: string;
    tone?: "default" | "danger";
    disabled?: boolean;
    dividerBefore?: boolean;
    onClick: () => void;
}
export interface ProfileMenuProps {
    name: string;
    email?: string;
    role?: string;
    avatarSrc?: string;
    status?: ProfileStatus;
    compact?: boolean;
    items: ProfileMenuItem[];
}
/**
 * Header user profile dropdown with avatar, status indicator, and account actions.
 */
export declare function ProfileMenu({ name, email, role, avatarSrc, status, compact, items, }: ProfileMenuProps): import("react").JSX.Element;
//# sourceMappingURL=ProfileMenu.d.ts.map