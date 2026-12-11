import type { ReactNode } from "react";
export interface KeyValueItem {
    label: string;
    value: ReactNode;
}
export interface KeyValueListProps {
    items: KeyValueItem[];
    columns?: 1 | 2;
    divided?: boolean;
}
/**
 * Structured label-value summary list for detail pages, profiles, and orders.
 */
export declare function KeyValueList({ items, columns, divided, }: KeyValueListProps): import("react").JSX.Element;
//# sourceMappingURL=KeyValueList.d.ts.map