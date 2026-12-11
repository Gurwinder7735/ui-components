import { type ReactNode } from "react";
export interface TabItem {
    value: string;
    label: string;
    content?: ReactNode;
    disabled?: boolean;
}
export interface TabsProps {
    items: TabItem[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
}
/**
 * Tabbed switcher with optional inline panel rendering.
 */
export declare function Tabs({ items, value, defaultValue, onChange }: TabsProps): import("react").JSX.Element;
//# sourceMappingURL=Tabs.d.ts.map