export interface ListItemData {
    id: string;
    title: string;
    subtitle?: string;
    meta?: string;
    avatarName?: string;
    onClick?: () => void;
}
export interface ListProps {
    items: ListItemData[];
    divided?: boolean;
}
/**
 * Structured vertical list for activity feeds, members, or settings rows.
 */
export declare function List({ items, divided }: ListProps): import("react").JSX.Element;
//# sourceMappingURL=List.d.ts.map