"use client";

import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { ClearIcon, SearchIcon } from "./icons";

export interface SearchInputProps {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  disabled?: boolean;
  fullWidth?: boolean;
  /** Accessible label for the clear button (default `"Clear search"`). */
  clearAriaLabel?: string;
}

/**
 * Search input with leading search icon and one-click clear button.
 */
export function SearchInput({
  placeholder = "Search...",
  value,
  defaultValue = "",
  onChange,
  onSearch,
  disabled = false,
  fullWidth = true,
  clearAriaLabel = "Clear search",
}: SearchInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = value !== undefined ? value : internalValue;

  function updateValue(next: string) {
    if (value === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  }

  return (
    <TextField
      type="search"
      placeholder={placeholder}
      value={currentValue}
      onChange={(event) => updateValue(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          onSearch?.(currentValue);
        }
      }}
      disabled={disabled}
      fullWidth={fullWidth}
      size="small"
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: currentValue ? (
            <InputAdornment position="end">
              <IconButton
                aria-label={clearAriaLabel}
                onClick={() => {
                  updateValue("");
                  onSearch?.("");
                }}
                edge="end"
                size="small"
                disabled={disabled}
              >
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
    />
  );
}
