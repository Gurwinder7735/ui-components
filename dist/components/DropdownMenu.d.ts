import { type ReactNode } from "react";
export interface DropdownMenuItem {
    label: string;
    onClick: () => void;
    tone?: "default" | "danger";
    disabled?: boolean;
}
export interface DropdownMenuProps {
    trigger: ReactNode;
    items: DropdownMenuItem[];
}
/**
 * Click-triggered action menu backed by MUI Menu.
 */
export declare function DropdownMenu({ trigger, items }: DropdownMenuProps): import("react").JSX.Element;
//# sourceMappingURL=DropdownMenu.d.ts.map