"use client";

import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import MuiTabs from "@mui/material/Tabs";
import { useState, type ReactNode } from "react";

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
export function Tabs({ items, value, defaultValue, onChange }: TabsProps) {
  const firstValue = items[0]?.value ?? "";
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? firstValue,
  );
  const activeValue = value !== undefined ? value : internalValue;
  const activeItem = items.find((item) => item.value === activeValue);

  return (
    <Box>
      <MuiTabs
        value={activeValue}
        onChange={(_event, next: string) => {
          if (value === undefined) {
            setInternalValue(next);
          }
          onChange?.(next);
        }}
        sx={(theme) => ({
          borderBottom:
            theme.surfaceStyle === "neumorphic" ? 0 : 1,
          borderColor: "divider",
        })}
      >
        {items.map((item) => (
          <Tab
            key={item.value}
            value={item.value}
            label={item.label}
            disabled={item.disabled}
          />
        ))}
      </MuiTabs>
      {activeItem?.content !== undefined ? (
        <Box sx={{ pt: 2 }}>{activeItem.content}</Box>
      ) : null}
    </Box>
  );
}
