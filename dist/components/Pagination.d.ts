export type PaginationSize = "sm" | "md";
export interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
    size?: PaginationSize;
}
/**
 * Page switcher backed by MUI Pagination.
 */
export declare function Pagination({ page, totalPages, onChange, size, }: PaginationProps): import("react").JSX.Element;
//# sourceMappingURL=Pagination.d.ts.map