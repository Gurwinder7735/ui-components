export interface NotificationItem {
    id: string;
    title: string;
    message: string;
    timestamp: string;
    unread?: boolean;
    onClick?: () => void;
}
export interface NotificationMenuProps {
    items: NotificationItem[];
    onMarkAllRead?: () => void;
    onClear?: () => void;
    emptyMessage?: string;
}
/**
 * Header notification bell popover with unread badge and quick actions.
 */
export declare function NotificationMenu({ items, onMarkAllRead, onClear, emptyMessage, }: NotificationMenuProps): import("react").JSX.Element;
//# sourceMappingURL=NotificationMenu.d.ts.map