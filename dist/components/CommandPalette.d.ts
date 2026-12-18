import { type ReactNode } from "react";
import { type IconName } from "./Icon";
export interface CommandPaletteItem {
    id: string;
    label: string;
    description?: string;
    group?: string;
    icon?: IconName | ReactNode;
    shortcut?: string[];
    keywords?: string[];
    disabled?: boolean;
    onSelect: () => void;
}
export interface CommandPaletteProps {
    items: CommandPaletteItem[];
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    enableHotkey?: boolean;
    showTrigger?: boolean;
    triggerLabel?: string;
    placeholder?: string;
    emptyMessage?: string;
    maxHeight?: number;
}
/**
 * Keyboard-driven command launcher and quick search dialog (Cmd+K / Ctrl+K).
 */
export declare function CommandPalette({ items, open: controlledOpen, defaultOpen, onOpenChange, enableHotkey, showTrigger, triggerLabel, placeholder, emptyMessage, maxHeight, }: CommandPaletteProps): import("react").JSX.Element;
//# sourceMappingURL=CommandPalette.d.ts.map