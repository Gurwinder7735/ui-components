"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import TextField from "@mui/material/TextField";
import { useState } from "react";

export interface TagInputProps {
  label?: string;
  value?: string[];
  defaultValue?: string[];
  placeholder?: string;
  maxTags?: number;
  onChange?: (tags: string[]) => void;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}

/**
 * Multi-tag input supporting Enter/comma addition and Backspace removal.
 */
export function TagInput({
  label,
  value,
  defaultValue = [],
  placeholder = "Type and press Enter...",
  maxTags,
  onChange,
  error,
  helperText,
  disabled = false,
  fullWidth = true,
}: TagInputProps) {
  const [internalTags, setInternalTags] = useState<string[]>(defaultValue);
  const [draft, setDraft] = useState("");
  const tags = value !== undefined ? value : internalTags;

  function updateTags(next: string[]) {
    if (value === undefined) {
      setInternalTags(next);
    }
    onChange?.(next);
  }

  function addTag(raw: string) {
    const cleaned = raw.trim();
    if (!cleaned) return;
    if (tags.includes(cleaned)) {
      setDraft("");
      return;
    }
    if (maxTags !== undefined && tags.length >= maxTags) return;
    updateTags([...tags, cleaned]);
    setDraft("");
  }

  return (
    <Box sx={{ width: fullWidth ? "100%" : "auto", display: "flex", flexDirection: "column", gap: 1 }}>
      <TextField
        label={label}
        value={draft}
        placeholder={placeholder}
        disabled={disabled || (maxTags !== undefined && tags.length >= maxTags)}
        fullWidth={fullWidth}
        size="small"
        error={Boolean(error)}
        helperText={error ?? helperText}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addTag(draft);
          } else if (event.key === "Backspace" && draft === "" && tags.length > 0) {
            updateTags(tags.slice(0, -1));
          }
        }}
      />
      {tags.length > 0 ? (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              onDelete={
                disabled
                  ? undefined
                  : () => updateTags(tags.filter((item) => item !== tag))
              }
            />
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
