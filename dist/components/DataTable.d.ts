import { type ReactNode } from "react";
import { type IconName } from "./Icon";
export interface DataTableColumn<T extends Record<string, unknown>> {
    key: keyof T & string;
    label: string;
    align?: "left" | "center" | "right";
    width?: number | string;
    sortable?: boolean;
    hidden?: boolean;
    exportValue?: (value: T[keyof T], row: T) => string | number;
    render?: (value: T[keyof T], row: T) => ReactNode;
}
export interface DataTableBulkAction<T extends Record<string, unknown>> {
    label: string;
    tone?: "primary" | "danger" | "outlined";
    onClick: (selectedRows: T[]) => void;
}
export interface DataTableRowAction {
    label: string;
    tone?: "default" | "danger";
    disabled?: boolean;
    onClick: () => void;
}
export interface DataTableEmptyState {
    title?: string;
    description?: string;
    icon?: IconName | ReactNode;
    actionLabel?: string;
    onAction?: () => void;
    secondaryActionLabel?: string;
    onSecondaryAction?: () => void;
}
export type DataTableDensity = "comfortable" | "compact";
export interface DataTablePaginationLabels {
    rowsPerPage?: string;
    displayedRows?: (info: {
        from: number;
        to: number;
        count: number;
    }) => string;
    getItemAriaLabel?: (type: string) => string;
}
export interface DataTableLabels {
    /** Overlay loading text. */
    loading?: string;
    /** Fallback empty message when `emptyState.title` is not provided. */
    empty?: string;
    /** Search input placeholder. */
    searchPlaceholder?: string;
    /** Heading of the inline error state. */
    errorTitle?: string;
    /** Retry button label of the inline error state. */
    retry?: string;
    densityComfortable?: string;
    densityCompact?: string;
    columns?: string;
    export?: string;
    exportWithCount?: (count: number) => string;
    exportCsv?: string;
    exportJson?: string;
    selectedCount?: (count: number) => string;
    clearSelection?: string;
    rowActionsAriaLabel?: string;
    noResultsTitle?: string;
    noResultsDescription?: (query: string) => string;
    clearSearch?: string;
    pagination?: DataTablePaginationLabels;
}
export declare const defaultDataTableLabels: Required<Omit<DataTableLabels, "pagination">>;
export declare const defaultDataTablePaginationLabels: Required<DataTablePaginationLabels>;
export interface DataTableProps<T extends Record<string, unknown>> {
    title?: string;
    columns: DataTableColumn<T>[];
    rows: T[];
    rowKey: (keyof T & string) | ((row: T) => string);
    loading?: boolean;
    loadingOverlay?: boolean;
    loadingText?: string;
    error?: string | null;
    errorDetails?: string;
    onRetry?: () => void;
    emptyMessage?: string;
    emptyState?: DataTableEmptyState;
    searchable?: boolean;
    searchPlaceholder?: string;
    exportable?: boolean;
    exportFileName?: string;
    selectable?: boolean;
    selectedKeys?: string[];
    onSelectionChange?: (keys: string[], rows: T[]) => void;
    bulkActions?: DataTableBulkAction<T>[];
    rowActions?: (row: T) => DataTableRowAction[];
    columnToggle?: boolean;
    densityToggle?: boolean;
    density?: DataTableDensity;
    pageSize?: number;
    pageSizeOptions?: number[];
    striped?: boolean;
    stickyHeader?: boolean;
    toolbarActions?: ReactNode;
    onRowClick?: (row: T) => void;
    /** Override built-in UI chrome labels (localisation). */
    labels?: DataTableLabels;
}
/**
 * Advanced, strongly-typed data table with search, sort, selection, bulk actions,
 * column visibility, density toggle, row actions, empty/error states, overlay loader, and CSV/JSON export.
 */
export declare function DataTable<T extends Record<string, unknown>>({ title, columns, rows, rowKey, loading, loadingOverlay, loadingText, error, errorDetails, onRetry, emptyMessage, emptyState, searchable, searchPlaceholder, exportable, exportFileName, selectable, selectedKeys, onSelectionChange, bulkActions, rowActions, columnToggle, densityToggle, density, pageSize, pageSizeOptions, striped, stickyHeader, toolbarActions, onRowClick, labels, }: DataTableProps<T>): import("react").JSX.Element;
//# sourceMappingURL=DataTable.d.ts.map