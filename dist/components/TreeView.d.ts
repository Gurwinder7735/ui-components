import type { ReactNode } from "react";
export interface TreeViewNode {
    id: string;
    label: string;
    disabled?: boolean;
    children?: TreeViewNode[];
}
export interface TreeViewProps {
    items: TreeViewNode[];
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
    multiSelect?: boolean;
    checkboxSelection?: boolean;
    selectedItems?: string[] | string | null;
    defaultSelectedItems?: string[] | string | null;
    onSelectedItemsChange?: (selected: string[] | string | null) => void;
    expandedItems?: string[];
    defaultExpandedItems?: string[];
    onExpandedItemsChange?: (expanded: string[]) => void;
    framed?: boolean;
    emptyMessage?: string;
}
/**
 * Hierarchical expandable tree view backed by MUI X RichTreeView.
 */
export declare function TreeView({ items, title, subtitle, actions, multiSelect, checkboxSelection, selectedItems, defaultSelectedItems, onSelectedItemsChange, expandedItems, defaultExpandedItems, onExpandedItemsChange, framed, emptyMessage, }: TreeViewProps): import("react").JSX.Element;
//# sourceMappingURL=TreeView.d.ts.map