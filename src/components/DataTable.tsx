"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Typography from "@mui/material/Typography";
import { useMemo, useState, type ReactNode } from "react";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { type IconName } from "./Icon";
import { ColumnsIcon, DownloadIcon, MoreVerticalIcon } from "./icons";
import { LoadingOverlay } from "./LoadingOverlay";
import { SearchInput } from "./SearchInput";
import { Skeleton } from "./Skeleton";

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
  displayedRows?: (info: { from: number; to: number; count: number }) => string;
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

export const defaultDataTableLabels: Required<
  Omit<DataTableLabels, "pagination">
> = {
  loading: "Refreshing data...",
  empty: "No records found.",
  searchPlaceholder: "Filter rows...",
  errorTitle: "Unable to load table data",
  retry: "Try Again",
  densityComfortable: "Comfortable",
  densityCompact: "Compact",
  columns: "Columns",
  export: "Export",
  exportWithCount: (count) => `Export (${count})`,
  exportCsv: "Export as CSV",
  exportJson: "Export as JSON",
  selectedCount: (count) => `${count} selected`,
  clearSelection: "Clear",
  rowActionsAriaLabel: "Row actions",
  noResultsTitle: "No matching results",
  noResultsDescription: (query) =>
    `No records matched "${query}". Try clearing or adjusting your search.`,
  clearSearch: "Clear Search",
};

export const defaultDataTablePaginationLabels: Required<DataTablePaginationLabels> =
  {
    rowsPerPage: "Rows per page",
    displayedRows: ({ from, to, count }) =>
      count === -1
        ? `${from}–${to} of more than ${to}`
        : `${from}–${to} of ${count}`,
    getItemAriaLabel: (type) => {
      switch (type) {
        case "first":
          return "Go to first page";
        case "last":
          return "Go to last page";
        case "next":
          return "Go to next page";
        default:
          return "Go to previous page";
      }
    },
  };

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

function escapeCsvCell(raw: unknown): string {
  const str = raw === null || raw === undefined ? "" : String(raw);
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/**
 * Advanced, strongly-typed data table with search, sort, selection, bulk actions,
 * column visibility, density toggle, row actions, empty/error states, overlay loader, and CSV/JSON export.
 */
export function DataTable<T extends Record<string, unknown>>({
  title,
  columns,
  rows,
  rowKey,
  loading = false,
  loadingOverlay = false,
  loadingText,
  error = null,
  errorDetails,
  onRetry,
  emptyMessage,
  emptyState,
  searchable = false,
  searchPlaceholder,
  exportable = false,
  exportFileName = "export",
  selectable = false,
  selectedKeys,
  onSelectionChange,
  bulkActions = [],
  rowActions,
  columnToggle = false,
  densityToggle = false,
  density = "comfortable",
  pageSize = 10,
  pageSizeOptions,
  striped = false,
  stickyHeader = false,
  toolbarActions,
  onRowClick,
  labels,
}: DataTableProps<T>) {
  const mergedLabels = {
    loading: labels?.loading ?? loadingText ?? defaultDataTableLabels.loading,
    empty: labels?.empty ?? emptyMessage ?? defaultDataTableLabels.empty,
    searchPlaceholder:
      labels?.searchPlaceholder ??
      searchPlaceholder ??
      defaultDataTableLabels.searchPlaceholder,
    errorTitle: labels?.errorTitle ?? defaultDataTableLabels.errorTitle,
    retry: labels?.retry ?? defaultDataTableLabels.retry,
    densityComfortable:
      labels?.densityComfortable ?? defaultDataTableLabels.densityComfortable,
    densityCompact:
      labels?.densityCompact ?? defaultDataTableLabels.densityCompact,
    columns: labels?.columns ?? defaultDataTableLabels.columns,
    export: labels?.export ?? defaultDataTableLabels.export,
    exportWithCount:
      labels?.exportWithCount ?? defaultDataTableLabels.exportWithCount,
    exportCsv: labels?.exportCsv ?? defaultDataTableLabels.exportCsv,
    exportJson: labels?.exportJson ?? defaultDataTableLabels.exportJson,
    selectedCount:
      labels?.selectedCount ?? defaultDataTableLabels.selectedCount,
    clearSelection:
      labels?.clearSelection ?? defaultDataTableLabels.clearSelection,
    rowActionsAriaLabel:
      labels?.rowActionsAriaLabel ?? defaultDataTableLabels.rowActionsAriaLabel,
    noResultsTitle:
      labels?.noResultsTitle ?? defaultDataTableLabels.noResultsTitle,
    noResultsDescription:
      labels?.noResultsDescription ??
      defaultDataTableLabels.noResultsDescription,
    clearSearch: labels?.clearSearch ?? defaultDataTableLabels.clearSearch,
  };
  const paginationLabels = {
    rowsPerPage:
      labels?.pagination?.rowsPerPage ??
      defaultDataTablePaginationLabels.rowsPerPage,
    displayedRows:
      labels?.pagination?.displayedRows ??
      defaultDataTablePaginationLabels.displayedRows,
    getItemAriaLabel:
      labels?.pagination?.getItemAriaLabel ??
      defaultDataTablePaginationLabels.getItemAriaLabel,
  };

  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<(keyof T & string) | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(pageSize);
  const [currentDensity, setCurrentDensity] =
    useState<DataTableDensity>(density);
  const [hiddenKeys, setHiddenKeys] = useState<string[]>(() =>
    columns.filter((col) => col.hidden).map((col) => col.key),
  );
  const [internalSelected, setInternalSelected] = useState<string[]>([]);

  const [exportAnchor, setExportAnchor] = useState<HTMLElement | null>(null);
  const [columnsAnchor, setColumnsAnchor] = useState<HTMLElement | null>(null);
  const [rowMenuState, setRowMenuState] = useState<{
    anchor: HTMLElement;
    actions: DataTableRowAction[];
  } | null>(null);

  const activeSelectedKeys =
    selectedKeys !== undefined ? selectedKeys : internalSelected;

  const visibleColumns = useMemo(
    () => columns.filter((col) => !hiddenKeys.includes(col.key)),
    [columns, hiddenKeys],
  );

  function getRowId(row: T): string {
    return typeof rowKey === "function" ? rowKey(row) : String(row[rowKey]);
  }

  const filteredRows = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return rows;
    return rows.filter((row) =>
      columns.some((col) => {
        const val = row[col.key];
        return (
          val !== null &&
          val !== undefined &&
          String(val).toLowerCase().includes(trimmed)
        );
      }),
    );
  }, [rows, columns, query]);

  const sortedRows = useMemo(() => {
    if (!sortKey) return filteredRows;
    return [...filteredRows].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal === bVal) return 0;
      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;
      const cmp =
        typeof aVal === "number" && typeof bVal === "number"
          ? aVal - bVal
          : String(aVal).localeCompare(String(bVal));
      return sortOrder === "asc" ? cmp : -cmp;
    });
  }, [filteredRows, sortKey, sortOrder]);

  const pagedRows = useMemo(() => {
    if (rowsPerPage <= 0) return sortedRows;
    const start = page * rowsPerPage;
    return sortedRows.slice(start, start + rowsPerPage);
  }, [sortedRows, page, rowsPerPage]);

  const selectedRows = useMemo(
    () =>
      rows.filter((row) => {
        const id =
          typeof rowKey === "function" ? rowKey(row) : String(row[rowKey]);
        return activeSelectedKeys.includes(id);
      }),
    [rows, activeSelectedKeys, rowKey],
  );

  function updateSelection(nextKeys: string[]) {
    if (selectedKeys === undefined) {
      setInternalSelected(nextKeys);
    }
    const nextRows = rows.filter((row) => nextKeys.includes(getRowId(row)));
    onSelectionChange?.(nextKeys, nextRows);
  }

  function handleSort(key: keyof T & string) {
    if (sortKey === key) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
    setPage(0);
  }

  function handleExport(format: "csv" | "json") {
    const targetRows = selectedRows.length > 0 ? selectedRows : sortedRows;
    if (format === "csv") {
      const header = visibleColumns
        .map((col) => escapeCsvCell(col.label))
        .join(",");
      const body = targetRows.map((row) =>
        visibleColumns
          .map((col) => {
            const raw = row[col.key];
            const val = col.exportValue ? col.exportValue(raw, row) : raw;
            return escapeCsvCell(val);
          })
          .join(","),
      );
      triggerDownload(
        `${exportFileName}.csv`,
        [header, ...body].join("\n"),
        "text/csv;charset=utf-8;",
      );
    } else {
      const payload = targetRows.map((row) => {
        const entry: Record<string, unknown> = {};
        visibleColumns.forEach((col) => {
          const raw = row[col.key];
          entry[col.key] = col.exportValue ? col.exportValue(raw, row) : raw;
        });
        return entry;
      });
      triggerDownload(
        `${exportFileName}.json`,
        JSON.stringify(payload, null, 2),
        "application/json;charset=utf-8;",
      );
    }
    setExportAnchor(null);
  }

  const pagedIds = pagedRows.map(getRowId);
  const allPagedSelected =
    pagedIds.length > 0 && pagedIds.every((id) => activeSelectedKeys.includes(id));
  const somePagedSelected =
    pagedIds.some((id) => activeSelectedKeys.includes(id)) && !allPagedSelected;

  const showToolbar =
    Boolean(title) ||
    searchable ||
    exportable ||
    columnToggle ||
    densityToggle ||
    Boolean(toolbarActions);

  const effectivePageSizeOptions =
    pageSizeOptions && pageSizeOptions.length > 0
      ? pageSizeOptions
      : Array.from(new Set([rowsPerPage, 10, 25, 50])).sort((a, b) => a - b);

  const totalColSpan =
    visibleColumns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0);

  return (
    <Paper variant="outlined" sx={{ overflow: "hidden", borderRadius: 2 }}>
      {showToolbar ? (
        <Box
          sx={{
            p: 2,
            borderBottom: 1,
            borderColor: "divider",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              flex: 1,
              minWidth: 220,
            }}
          >
            {title ? (
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600, whiteSpace: "nowrap" }}
              >
                {title}
              </Typography>
            ) : null}
            {searchable ? (
              <Box sx={{ flex: 1, maxWidth: 360 }}>
                <SearchInput
                  placeholder={mergedLabels.searchPlaceholder}
                  value={query}
                  onChange={(next) => {
                    setQuery(next);
                    setPage(0);
                  }}
                />
              </Box>
            ) : null}
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {toolbarActions}

            {densityToggle ? (
              <Button
                size="small"
                variant="outlined"
                onClick={() =>
                  setCurrentDensity((prev) =>
                    prev === "comfortable" ? "compact" : "comfortable",
                  )
                }
              >
                {currentDensity === "compact"
                  ? mergedLabels.densityComfortable
                  : mergedLabels.densityCompact}
              </Button>
            ) : null}

            {columnToggle ? (
              <>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<ColumnsIcon />}
                  onClick={(event) => setColumnsAnchor(event.currentTarget)}
                >
                  {mergedLabels.columns}
                </Button>
                <Menu
                  anchorEl={columnsAnchor}
                  open={Boolean(columnsAnchor)}
                  onClose={() => setColumnsAnchor(null)}
                >
                  {columns.map((col) => {
                    const visible = !hiddenKeys.includes(col.key);
                    return (
                      <MenuItem
                        key={col.key}
                        onClick={() => {
                          setHiddenKeys((prev) =>
                            visible
                              ? prev.length < columns.length - 1
                                ? [...prev, col.key]
                                : prev
                              : prev.filter((k) => k !== col.key),
                          );
                        }}
                      >
                        <Checkbox
                          checked={visible}
                          size="small"
                          sx={{ mr: 1, p: 0 }}
                        />
                        <Typography variant="body2">{col.label}</Typography>
                      </MenuItem>
                    );
                  })}
                </Menu>
              </>
            ) : null}

            {exportable ? (
              <>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  disabled={sortedRows.length === 0}
                  onClick={(event) => setExportAnchor(event.currentTarget)}
                >
                  {selectedRows.length > 0
                    ? mergedLabels.exportWithCount(selectedRows.length)
                    : mergedLabels.export}
                </Button>
                <Menu
                  anchorEl={exportAnchor}
                  open={Boolean(exportAnchor)}
                  onClose={() => setExportAnchor(null)}
                >
                  <MenuItem onClick={() => handleExport("csv")}>
                    {mergedLabels.exportCsv}
                  </MenuItem>
                  <MenuItem onClick={() => handleExport("json")}>
                    {mergedLabels.exportJson}
                  </MenuItem>
                </Menu>
              </>
            ) : null}
          </Box>
        </Box>
      ) : null}

      {selectable && selectedRows.length > 0 ? (
        <Box
          sx={{
            px: 2,
            py: 1,
            bgcolor: "action.selected",
            borderBottom: 1,
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {mergedLabels.selectedCount(selectedRows.length)}
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {bulkActions.map((action, idx) => (
              <Button
                key={`${action.label}-${idx}`}
                size="small"
                variant={action.tone === "outlined" ? "outlined" : "contained"}
                color={action.tone === "danger" ? "error" : "primary"}
                onClick={() => action.onClick(selectedRows)}
              >
                {action.label}
              </Button>
            ))}
            <Button
              size="small"
              variant="text"
              onClick={() => updateSelection([])}
            >
              {mergedLabels.clearSelection}
            </Button>
          </Box>
        </Box>
      ) : null}

      <LoadingOverlay loading={loadingOverlay} label={mergedLabels.loading}>
        <TableContainer sx={stickyHeader ? { maxHeight: 460 } : undefined}>
          <Table
            stickyHeader={stickyHeader}
            size={currentDensity === "compact" ? "small" : "medium"}
          >
            <TableHead>
              <TableRow>
                {selectable ? (
                  <TableCell
                    padding="checkbox"
                    sx={{ bgcolor: "background.paper" }}
                  >
                    <Checkbox
                      size="small"
                      indeterminate={somePagedSelected}
                      checked={allPagedSelected}
                      onChange={(event) => {
                        if (event.target.checked) {
                          const merged = Array.from(
                            new Set([...activeSelectedKeys, ...pagedIds]),
                          );
                          updateSelection(merged);
                        } else {
                          updateSelection(
                            activeSelectedKeys.filter(
                              (id) => !pagedIds.includes(id),
                            ),
                          );
                        }
                      }}
                    />
                  </TableCell>
                ) : null}

                {visibleColumns.map((column) => (
                  <TableCell
                    key={column.key}
                    align={column.align ?? "left"}
                    sx={{
                      width: column.width,
                      fontWeight: 600,
                      bgcolor: "background.paper",
                    }}
                  >
                    {column.sortable ? (
                      <TableSortLabel
                        active={sortKey === column.key}
                        direction={sortKey === column.key ? sortOrder : "asc"}
                        onClick={() => handleSort(column.key)}
                      >
                        {column.label}
                      </TableSortLabel>
                    ) : (
                      column.label
                    )}
                  </TableCell>
                ))}

                {rowActions ? (
                  <TableCell
                    align="right"
                    sx={{ width: 52, bgcolor: "background.paper" }}
                  />
                ) : null}
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                Array.from({ length: Math.min(rowsPerPage, 5) }).map((_, idx) => (
                  <TableRow key={`skeleton-${idx}`}>
                    <TableCell colSpan={totalColSpan}>
                      <Skeleton variant="text" height={22} />
                    </TableCell>
                  </TableRow>
                ))
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={totalColSpan} sx={{ p: 0 }}>
                    <ErrorState
                      compact
                      variant="server"
                      title={mergedLabels.errorTitle}
                      message={error}
                      technicalDetails={errorDetails}
                      retryLabel={mergedLabels.retry}
                      onRetry={onRetry}
                    />
                  </TableCell>
                </TableRow>
              ) : pagedRows.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={totalColSpan} sx={{ p: 0 }}>
                    {query.trim() ? (
                      <EmptyState
                        compact
                        icon="search"
                        title={mergedLabels.noResultsTitle}
                        description={mergedLabels.noResultsDescription(
                          query.trim(),
                        )}
                        actionLabel={mergedLabels.clearSearch}
                        onAction={() => {
                          setQuery("");
                          setPage(0);
                        }}
                      />
                    ) : (
                      <EmptyState
                        compact
                        icon={emptyState?.icon ?? "inventory"}
                        title={emptyState?.title ?? mergedLabels.empty}
                        description={emptyState?.description}
                        actionLabel={emptyState?.actionLabel}
                        onAction={emptyState?.onAction}
                        secondaryActionLabel={emptyState?.secondaryActionLabel}
                        onSecondaryAction={emptyState?.onSecondaryAction}
                      />
                    )}
                  </TableCell>
                </TableRow>
              ) : (
                pagedRows.map((row, rowIndex) => {
                  const id = getRowId(row);
                  const isSelected = activeSelectedKeys.includes(id);
                  const actions = rowActions ? rowActions(row) : [];

                  return (
                    <TableRow
                      key={id}
                      hover={Boolean(onRowClick)}
                      selected={isSelected}
                      onClick={onRowClick ? () => onRowClick(row) : undefined}
                      sx={{
                        cursor: onRowClick ? "pointer" : "default",
                        bgcolor:
                          striped && !isSelected && rowIndex % 2 === 1
                            ? "action.hover"
                            : undefined,
                      }}
                    >
                      {selectable ? (
                        <TableCell
                          padding="checkbox"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <Checkbox
                            size="small"
                            checked={isSelected}
                            onChange={(event) => {
                              if (event.target.checked) {
                                updateSelection([...activeSelectedKeys, id]);
                              } else {
                                updateSelection(
                                  activeSelectedKeys.filter((k) => k !== id),
                                );
                              }
                            }}
                          />
                        </TableCell>
                      ) : null}

                      {visibleColumns.map((column) => {
                        const value = row[column.key];
                        return (
                          <TableCell
                            key={column.key}
                            align={column.align ?? "left"}
                          >
                            {column.render
                              ? column.render(value, row)
                              : value === null || value === undefined
                                ? "—"
                                : String(value)}
                          </TableCell>
                        );
                      })}

                      {rowActions ? (
                        <TableCell
                          align="right"
                          onClick={(event) => event.stopPropagation()}
                        >
                          {actions.length > 0 ? (
                            <IconButton
                              aria-label={mergedLabels.rowActionsAriaLabel}
                              size="small"
                              onClick={(event) =>
                                setRowMenuState({
                                  anchor: event.currentTarget,
                                  actions,
                                })
                              }
                            >
                              <MoreVerticalIcon />
                            </IconButton>
                          ) : null}
                        </TableCell>
                      ) : null}
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </LoadingOverlay>

      {rowMenuState ? (
        <Menu
          anchorEl={rowMenuState.anchor}
          open
          onClose={() => setRowMenuState(null)}
        >
          {rowMenuState.actions.map((action, idx) => (
            <MenuItem
              key={`${action.label}-${idx}`}
              disabled={action.disabled}
              sx={action.tone === "danger" ? { color: "error.main" } : undefined}
              onClick={() => {
                setRowMenuState(null);
                action.onClick();
              }}
            >
              {action.label}
            </MenuItem>
          ))}
        </Menu>
      ) : null}

      {!error && rowsPerPage > 0 && sortedRows.length > 0 ? (
        <TablePagination
          component="div"
          count={sortedRows.length}
          page={page}
          onPageChange={(_event, nextPage) => setPage(nextPage)}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={effectivePageSizeOptions}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(parseInt(event.target.value, 10));
            setPage(0);
          }}
          labelRowsPerPage={paginationLabels.rowsPerPage}
          labelDisplayedRows={({ from, to, count }) =>
            paginationLabels.displayedRows({ from, to, count })
          }
          getItemAriaLabel={(type) => paginationLabels.getItemAriaLabel(type)}
        />
      ) : null}
    </Paper>
  );
}
