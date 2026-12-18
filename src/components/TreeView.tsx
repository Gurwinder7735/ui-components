"use client";

import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { RichTreeView } from "@mui/x-tree-view/RichTreeView";
import type { ReactNode } from "react";
import { EmptyState } from "./EmptyState";
import { tokens } from "../tokens";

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
export function TreeView({
  items,
  title,
  subtitle,
  actions,
  multiSelect = false,
  checkboxSelection = false,
  selectedItems,
  defaultSelectedItems,
  onSelectedItemsChange,
  expandedItems,
  defaultExpandedItems,
  onExpandedItemsChange,
  framed = true,
  emptyMessage = "No tree items available.",
}: TreeViewProps) {
  const hasHeader = Boolean(title || subtitle || actions);

  const inner = (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      {hasHeader ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            {title ? (
              <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                {title}
              </Typography>
            ) : null}
            {subtitle ? (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {actions}
        </Box>
      ) : null}

      {items.length === 0 ? (
        <EmptyState title={emptyMessage} icon="layers" compact />
      ) : multiSelect ? (
        <RichTreeView
          items={items}
          multiSelect
          checkboxSelection={checkboxSelection}
          selectedItems={
            Array.isArray(selectedItems) ? selectedItems : undefined
          }
          defaultSelectedItems={
            Array.isArray(defaultSelectedItems) ? defaultSelectedItems : undefined
          }
          onSelectedItemsChange={(_event, itemIds) =>
            onSelectedItemsChange?.(itemIds)
          }
          expandedItems={expandedItems}
          defaultExpandedItems={defaultExpandedItems}
          onExpandedItemsChange={(_event, itemIds) =>
            onExpandedItemsChange?.(itemIds)
          }
          isItemDisabled={(item) => Boolean(item.disabled)}
        />
      ) : (
        <RichTreeView
          items={items}
          checkboxSelection={checkboxSelection}
          selectedItems={
            typeof selectedItems === "string" || selectedItems === null
              ? selectedItems
              : undefined
          }
          defaultSelectedItems={
            typeof defaultSelectedItems === "string" ||
            defaultSelectedItems === null
              ? defaultSelectedItems
              : undefined
          }
          onSelectedItemsChange={(_event, itemId) =>
            onSelectedItemsChange?.(itemId)
          }
          expandedItems={expandedItems}
          defaultExpandedItems={defaultExpandedItems}
          onExpandedItemsChange={(_event, itemIds) =>
            onExpandedItemsChange?.(itemIds)
          }
          isItemDisabled={(item) => Boolean(item.disabled)}
        />
      )}
    </Box>
  );

  if (!framed) {
    return inner;
  }

  return (
    <Paper
      variant="outlined"
      sx={(theme) => {
        if (theme.surfaceStyle === "neumorphic" && theme.neumorphic) {
          return {
            p: 2.5,
            borderRadius: 3,
            boxShadow: theme.neumorphic.raisedMd,
          };
        }
        const translucent =
          theme.surfaceStyle === "liquid-glass"
            ? theme.liquidGlass
            : theme.surfaceStyle === "glass"
              ? theme.glass
              : undefined;
        if (translucent) {
          return {
            p: 2.5,
            borderRadius: theme.surfaceStyle === "liquid-glass" ? 4 : 3,
            boxShadow: translucent.shadowMd,
            backdropFilter: translucent.blur,
            WebkitBackdropFilter: translucent.blur,
          };
        }
        if (theme.surfaceStyle === "clay" && theme.clay) {
          return {
            p: 2.5,
            borderRadius: 4,
            boxShadow: theme.clay.clayMd,
          };
        }
        const shadows = theme.tokens?.spacing.shadows ?? tokens.spacing.shadows;
        return {
          p: 2.5,
          borderRadius: 2.5,
          boxShadow: shadows.sm,
        };
      }}
    >
      {inner}
    </Paper>
  );
}
