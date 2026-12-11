export interface FilterChipOption {
    label: string;
    value: string;
}
export interface FilterChipsProps {
    options: FilterChipOption[];
    value?: string[];
    defaultValue?: string[];
    multiple?: boolean;
    onChange?: (values: string[]) => void;
}
/**
 * Selectable filter pill group for categories, tags, and table filters.
 */
export declare function FilterChips({ options, value, defaultValue, multiple, onChange, }: FilterChipsProps): import("react").JSX.Element;
//# sourceMappingURL=FilterChips.d.ts.map