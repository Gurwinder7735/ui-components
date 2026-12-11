import type { ReactNode } from "react";
import { type IconName } from "./Icon";
export interface EmptyStateProps {
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
    secondaryActionLabel?: string;
    onSecondaryAction?: () => void;
    icon?: IconName | ReactNode;
    compact?: boolean;
}
/**
 * Centered placeholder shown when a list, table, or page has no content.
 */
export declare function EmptyState({ title, description, actionLabel, onAction, secondaryActionLabel, onSecondaryAction, icon, compact, }: EmptyStateProps): import("react").JSX.Element;
//# sourceMappingURL=EmptyState.d.ts.map