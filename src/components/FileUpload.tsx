"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { useRef, useState } from "react";
import { UploadIcon } from "./icons";

export interface FileUploadProps {
  label?: string;
  accept?: string;
  multiple?: boolean;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  onFilesChange?: (files: File[]) => void;
}

/**
 * Accessible file picker box with selected file chips.
 */
export function FileUpload({
  label = "Upload files",
  accept,
  multiple = false,
  helperText,
  error,
  disabled = false,
  onFilesChange,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);

  function handleSelection(selectedList: FileList | null) {
    if (!selectedList) return;
    const next = Array.from(selectedList);
    setFiles(next);
    onFilesChange?.(next);
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => handleSelection(event.target.files)}
      />
      <Box
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(event) => {
          if (!disabled && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        sx={{
          border: "1px dashed",
          borderColor: error ? "error.main" : "divider",
          borderRadius: 2,
          p: 2.5,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.6 : 1,
          bgcolor: "background.paper",
          "&:hover": disabled ? undefined : { borderColor: "primary.main" },
        }}
      >
        <UploadIcon />
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {label}
        </Typography>
        {helperText ? (
          <Typography variant="caption" color="text.secondary">
            {helperText}
          </Typography>
        ) : null}
      </Box>

      {files.length > 0 ? (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
          {files.map((file, idx) => (
            <Chip
              key={`${file.name}-${idx}`}
              label={file.name}
              size="small"
              onDelete={
                disabled
                  ? undefined
                  : () => {
                      const remaining = files.filter((_, i) => i !== idx);
                      setFiles(remaining);
                      onFilesChange?.(remaining);
                    }
              }
            />
          ))}
        </Box>
      ) : null}

      {error ? (
        <Typography variant="caption" color="error">
          {error}
        </Typography>
      ) : null}
    </Box>
  );
}
