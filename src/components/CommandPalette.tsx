"use client";

import CloseRounded from "@mui/icons-material/CloseRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import Box from "@mui/material/Box";
import Dialog from "@mui/material/Dialog";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { EmptyState } from "./EmptyState";
import { Icon, type IconName } from "./Icon";

export interface CommandPaletteItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  icon?: IconName | ReactNode;
  shortcut?: string[];
  keywords?: string[];
  disabled?: boolean;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  items: CommandPaletteItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  enableHotkey?: boolean;
  showTrigger?: boolean;
  triggerLabel?: string;
  placeholder?: string;
  emptyMessage?: string;
  maxHeight?: number;
}

function KeyCap({ label }: { label: string }) {
  return (
    <Box
      component="kbd"
      sx={(theme) => ({
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 20,
        height: 20,
        px: 0.65,
        borderRadius: 0.75,
        border: 1,
        borderColor: "divider",
        bgcolor:
          theme.palette.mode === "dark"
            ? alpha(theme.palette.common.white, 0.06)
            : alpha(theme.palette.common.black, 0.04),
        fontFamily: "inherit",
        fontSize: "0.7rem",
        fontWeight: 600,
        lineHeight: 1,
        color: "text.secondary",
      })}
    >
      {label}
    </Box>
  );
}

/**
 * Keyboard-driven command launcher and quick search dialog (Cmd+K / Ctrl+K).
 */
export function CommandPalette({
  items,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  enableHotkey = true,
  showTrigger = false,
  triggerLabel = "Search commands...",
  placeholder = "Type a command or search...",
  emptyMessage = "No matching commands.",
  maxHeight = 360,
}: CommandPaletteProps) {
  const theme = useTheme();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
      if (!next) {
        setQuery("");
        setActiveIndex(0);
      }
    },
    [isControlled, onOpenChange],
  );

  useEffect(() => {
    if (!enableHotkey) return;
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!isOpen);
      }
    };
    window.addEventListener("keydown", handleGlobalKeyDown);
    return () => window.removeEventListener("keydown", handleGlobalKeyDown);
  }, [enableHotkey, isOpen, setOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const haystacks = [
        item.label,
        item.description ?? "",
        item.group ?? "",
        ...(item.keywords ?? []),
      ];
      return haystacks.some((h) => h.toLowerCase().includes(q));
    });
  }, [items, query]);

  const groupedSections = useMemo(() => {
    const sections: Array<{ group: string; entries: Array<{ item: CommandPaletteItem; flatIndex: number }> }> = [];
    const groupMap = new Map<string, Array<{ item: CommandPaletteItem; flatIndex: number }>>();

    filteredItems.forEach((item, flatIndex) => {
      const groupName = item.group ?? "Commands";
      let bucket = groupMap.get(groupName);
      if (!bucket) {
        bucket = [];
        groupMap.set(groupName, bucket);
        sections.push({ group: groupName, entries: bucket });
      }
      bucket.push({ item, flatIndex });
    });

    return sections;
  }, [filteredItems]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const moveSelection = (delta: 1 | -1) => {
    if (filteredItems.length === 0) return;
    let next = activeIndex;
    for (let step = 0; step < filteredItems.length; step += 1) {
      next = (next + delta + filteredItems.length) % filteredItems.length;
      if (!filteredItems[next]?.disabled) {
        setActiveIndex(next);
        return;
      }
    }
  };

  const executeItem = (item?: CommandPaletteItem) => {
    if (!item || item.disabled) return;
    setOpen(false);
    item.onSelect();
  };

  const handleDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      moveSelection(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      moveSelection(-1);
    } else if (e.key === "Enter") {
      const current = filteredItems[activeIndex];
      if (current && !current.disabled) {
        e.preventDefault();
        executeItem(current);
      }
    }
  };

  return (
    <>
      {showTrigger ? (
        <Box
          component="button"
          type="button"
          onClick={() => setOpen(true)}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            px: 1.5,
            py: 0.75,
            minWidth: 220,
            borderRadius: 1.5,
            border: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            color: "text.secondary",
            cursor: "pointer",
            fontFamily: "inherit",
            transition: "border-color 150ms ease, background-color 150ms ease",
            "&:hover": {
              borderColor: "text.secondary",
              bgcolor: alpha(theme.palette.action.hover, 0.5),
            },
          }}
        >
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1 }}>
            <SearchRounded sx={{ fontSize: 18 }} />
            <Typography variant="body2">{triggerLabel}</Typography>
          </Box>
          {enableHotkey ? (
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.4 }}>
              <KeyCap label="⌘" />
              <KeyCap label="K" />
            </Box>
          ) : null}
        </Box>
      ) : null}

      <Dialog
        open={isOpen}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        aria-label="Command palette"
        onKeyDown={handleDialogKeyDown}
        slotProps={{
          paper: {
            sx: {
              borderRadius: 2.5,
              overflow: "hidden",
              alignSelf: "flex-start",
              mt: { xs: 4, sm: 10 },
            },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.25,
            px: 2,
            py: 1.25,
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <SearchRounded sx={{ color: "text.secondary", fontSize: 20 }} />
          <InputBase
            inputRef={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            fullWidth
            inputProps={{ "aria-label": placeholder }}
            sx={{ fontSize: "0.95rem" }}
          />
          {query ? (
            <IconButton
              size="small"
              aria-label="Clear query"
              onClick={() => setQuery("")}
            >
              <CloseRounded fontSize="small" />
            </IconButton>
          ) : null}
        </Box>

        <Box sx={{ maxHeight, overflowY: "auto", p: 1 }}>
          {filteredItems.length === 0 ? (
            <EmptyState title={emptyMessage} icon="search" compact />
          ) : (
            <List disablePadding>
              {groupedSections.map((section, sectionIdx) => (
                <Box
                  key={section.group}
                  sx={{ mt: sectionIdx > 0 ? 1 : 0 }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{
                      display: "block",
                      px: 1.25,
                      py: 0.5,
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {section.group}
                  </Typography>

                  {section.entries.map(({ item, flatIndex }) => {
                    const isActive = flatIndex === activeIndex;
                    const renderedIcon =
                      typeof item.icon === "string" ? (
                        <Icon name={item.icon as IconName} size="sm" tone="muted" />
                      ) : (
                        item.icon
                      );

                    return (
                      <ListItemButton
                        key={item.id}
                        selected={isActive}
                        disabled={item.disabled}
                        onMouseEnter={() => setActiveIndex(flatIndex)}
                        onClick={() => executeItem(item)}
                        sx={{
                          borderRadius: 1.5,
                          px: 1.25,
                          py: 1,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.25,
                            minWidth: 0,
                          }}
                        >
                          {renderedIcon ? (
                            <Box sx={{ display: "flex", flexShrink: 0 }}>
                              {renderedIcon}
                            </Box>
                          ) : null}
                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 500,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                              }}
                            >
                              {item.label}
                            </Typography>
                            {item.description ? (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{
                                  display: "block",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {item.description}
                              </Typography>
                            ) : null}
                          </Box>
                        </Box>

                        {item.shortcut && item.shortcut.length > 0 ? (
                          <Box
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.4,
                              flexShrink: 0,
                            }}
                          >
                            {item.shortcut.map((key, idx) => (
                              <KeyCap key={`${key}-${idx}`} label={key} />
                            ))}
                          </Box>
                        ) : null}
                      </ListItemButton>
                    );
                  })}
                </Box>
              ))}
            </List>
          )}
        </Box>

        <Divider />
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1,
            bgcolor: alpha(theme.palette.action.hover, 0.35),
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6 }}>
              <KeyCap label="↑" />
              <KeyCap label="↓" />
              <Typography variant="caption" color="text.secondary">
                Navigate
              </Typography>
            </Box>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6 }}>
              <KeyCap label="↵" />
              <Typography variant="caption" color="text.secondary">
                Select
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.6 }}>
            <KeyCap label="Esc" />
            <Typography variant="caption" color="text.secondary">
              Close
            </Typography>
          </Box>
        </Box>
      </Dialog>
    </>
  );
}
