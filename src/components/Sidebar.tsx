"use client";

import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import MuiList from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { alpha } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { Fragment, useState, type ReactNode } from "react";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
} from "../icons";
import { Icon, type IconName } from "./Icon";

export type SidebarBadgeTone =
  | "primary"
  | "neutral"
  | "success"
  | "warning"
  | "error";

export interface SidebarSubItem {
  label: string;
  href?: string;
  active?: boolean;
  badge?: string | number;
  badgeTone?: SidebarBadgeTone;
  disabled?: boolean;
  onClick?: () => void;
}

export interface SidebarItem {
  label: string;
  href?: string;
  icon?: IconName | ReactNode;
  active?: boolean;
  badge?: string | number;
  badgeTone?: SidebarBadgeTone;
  disabled?: boolean;
  onClick?: () => void;
  children?: SidebarSubItem[];
  defaultOpen?: boolean;
}

export interface SidebarSection {
  title?: string;
  items: SidebarItem[];
}

export type SidebarVariant = "default" | "compact" | "floating" | "tinted";
export type SidebarActiveVariant = "soft" | "pill" | "bar" | "subtle";
export type SidebarWidth = "sm" | "md" | "lg";

export interface SidebarProps {
  sections: SidebarSection[];
  variant?: SidebarVariant;
  activeVariant?: SidebarActiveVariant;
  width?: SidebarWidth;
  bordered?: boolean;
  collapsible?: boolean;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  header?: ReactNode;
  collapsedHeader?: ReactNode;
  footer?: ReactNode;
}

const widthMap: Record<SidebarWidth, number> = {
  sm: 220,
  md: 256,
  lg: 296,
};

const badgeColorMap: Record<
  SidebarBadgeTone,
  "primary" | "default" | "success" | "warning" | "error"
> = {
  primary: "primary",
  neutral: "default",
  success: "success",
  warning: "warning",
  error: "error",
};

function renderSidebarIcon(icon: IconName | ReactNode | undefined) {
  if (!icon) return null;
  if (typeof icon === "string") {
    return <Icon name={icon as IconName} size="sm" />;
  }
  return icon;
}

/**
 * Multi-variant, collapsible sidebar navigation with icon support and nested sub-menus.
 */
export function Sidebar({
  sections,
  variant = "default",
  activeVariant = "soft",
  width = "md",
  bordered = true,
  collapsible = false,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  header,
  collapsedHeader,
  footer,
}: SidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isCollapsed = collapsed !== undefined ? collapsed : internalCollapsed;

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    sections.forEach((section) => {
      section.items.forEach((item) => {
        if (item.children?.length) {
          const hasActiveChild = item.children.some((c) => c.active);
          if (item.defaultOpen || hasActiveChild) {
            initial[item.label] = true;
          }
        }
      });
    });
    return initial;
  });

  function toggleCollapse() {
    const next = !isCollapsed;
    if (collapsed === undefined) {
      setInternalCollapsed(next);
    }
    onCollapsedChange?.(next);
  }

  function toggleGroup(label: string) {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  }

  const isCompact = variant === "compact";
  const isFloating = variant === "floating";
  const isTinted = variant === "tinted";
  const targetWidth = isCollapsed ? 74 : widthMap[width];

  function getActiveSx(active?: boolean) {
    if (!active) {
      return {
        "&:hover": {
          bgcolor: "action.hover",
        },
      };
    }

    if (activeVariant === "bar") {
      return (theme: { palette: { primary: { main: string } } }) => ({
        bgcolor: alpha(theme.palette.primary.main, 0.08),
        color: "primary.main",
        boxShadow: `inset 3px 0 0 ${theme.palette.primary.main}`,
        borderRadius: "0 8px 8px 0",
        "&:hover": {
          bgcolor: alpha(theme.palette.primary.main, 0.13),
        },
        "& .MuiListItemIcon-root": {
          color: "primary.main",
        },
      });
    }

    if (activeVariant === "subtle") {
      return {
        bgcolor: "action.selected",
        color: "text.primary",
        "&:hover": {
          bgcolor: "action.selected",
        },
        "& .MuiListItemIcon-root": {
          color: "primary.main",
        },
      };
    }

    if (activeVariant === "pill") {
      return {
        bgcolor: "primary.main",
        color: "primary.contrastText",
        "&:hover": {
          bgcolor: "primary.dark",
        },
        "& .MuiListItemIcon-root": {
          color: "primary.contrastText",
        },
      };
    }

    return (theme: { palette: { primary: { main: string } } }) => ({
      bgcolor: alpha(theme.palette.primary.main, 0.1),
      color: "primary.main",
      "&:hover": {
        bgcolor: alpha(theme.palette.primary.main, 0.16),
      },
      "& .MuiListItemIcon-root": {
        color: "primary.main",
      },
    });
  }

  return (
    <Box
      component="aside"
      sx={(theme) => ({
        width: { xs: "100%", md: targetWidth },
        flexShrink: 0,
        transition: "width 180ms ease",
        bgcolor: isTinted
          ? alpha(theme.palette.text.primary, 0.025)
          : "background.paper",
        borderStyle: "solid",
        borderColor: alpha(theme.palette.divider, 0.8),
        borderWidth: 0,
        borderTopWidth: bordered && isFloating ? "1px" : 0,
        borderLeftWidth: bordered && isFloating ? "1px" : 0,
        borderRightWidth: bordered
          ? isFloating
            ? "1px"
            : { xs: 0, md: "1px" }
          : 0,
        borderBottomWidth: bordered
          ? isFloating
            ? "1px"
            : { xs: "1px", md: 0 }
          : 0,
        borderRadius: isFloating ? 3 : 0,
        m: isFloating ? { xs: 1, md: 2 } : 0,
        boxShadow: isFloating ? theme.shadows[1] : "none",
        display: "flex",
        flexDirection: "column",
        minHeight: { md: isFloating ? "calc(100% - 32px)" : "100%" },
        overflow: "hidden",
      })}
    >
      {header || collapsedHeader || collapsible ? (
        <Box
          sx={{
            px: isCollapsed ? 1.25 : 2,
            py: isCompact ? 1.25 : 1.75,
            display: "flex",
            alignItems: "center",
            justifyContent: isCollapsed ? "center" : "space-between",
            gap: 1,
          }}
        >
          {isCollapsed ? (
            collapsedHeader ? (
              <Box>{collapsedHeader}</Box>
            ) : null
          ) : header ? (
            <Box sx={{ minWidth: 0, flex: 1 }}>{header}</Box>
          ) : (
            <span />
          )}

          {collapsible ? (
            <Tooltip
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              placement="right"
            >
              <IconButton
                aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                size="small"
                onClick={toggleCollapse}
                sx={{
                  color: "text.secondary",
                  borderRadius: 1.5,
                  "&:hover": { bgcolor: "action.hover", color: "text.primary" },
                }}
              >
                {isCollapsed ? (
                  <ChevronRightIcon fontSize="small" />
                ) : (
                  <ChevronLeftIcon fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
          ) : null}
        </Box>
      ) : null}

      <Box
        sx={{
          px: isCollapsed ? 1 : isCompact ? 1 : 1.5,
          pb: 2,
          pt: 0.5,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: isCompact ? 1.5 : 2.25,
          overflowY: "auto",
        }}
      >
        {sections.map((section, sectionIdx) => (
          <Box key={`${section.title ?? "group"}-${sectionIdx}`}>
            {section.title && !isCollapsed ? (
              <Typography
                variant="overline"
                color="text.secondary"
                sx={{
                  px: 1.5,
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  display: "block",
                  mb: 0.5,
                  letterSpacing: "0.08em",
                  opacity: 0.8,
                }}
              >
                {section.title}
              </Typography>
            ) : null}

            <MuiList
              disablePadding
              sx={{ display: "flex", flexDirection: "column", gap: 0.35 }}
            >
              {section.items.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const isGroupOpen = Boolean(openGroups[item.label]);
                const renderedIcon = renderSidebarIcon(item.icon);

                const itemButton = (
                  <ListItemButton
                    component={item.href && !hasChildren ? "a" : "button"}
                    href={item.href && !hasChildren ? item.href : undefined}
                    disabled={item.disabled}
                    selected={item.active}
                    onClick={() => {
                      if (hasChildren) {
                        if (isCollapsed) {
                          toggleCollapse();
                        }
                        toggleGroup(item.label);
                      } else {
                        item.onClick?.();
                      }
                    }}
                    sx={{
                      borderRadius: 2,
                      py: isCompact ? 0.6 : 0.85,
                      px: isCollapsed ? 1 : 1.5,
                      justifyContent: isCollapsed ? "center" : "flex-start",
                      width: "100%",
                      textAlign: "left",
                      color: "text.secondary",
                      ...getActiveSx(item.active),
                    }}
                  >
                    {renderedIcon ? (
                      <ListItemIcon
                        sx={{
                          minWidth: isCollapsed ? 0 : 32,
                          color: item.active ? "inherit" : "text.secondary",
                          justifyContent: "center",
                        }}
                      >
                        {renderedIcon}
                      </ListItemIcon>
                    ) : null}

                    {!isCollapsed ? (
                      <>
                        <ListItemText
                          primary={item.label}
                          slotProps={{
                            primary: {
                              variant: "body2",
                              noWrap: true,
                              sx: { fontWeight: item.active ? 600 : 500 },
                            },
                          }}
                        />

                        {item.badge !== undefined ? (
                          <Chip
                            label={item.badge}
                            size="small"
                            color={
                              item.active && activeVariant === "pill"
                                ? "default"
                                : badgeColorMap[item.badgeTone ?? "primary"]
                            }
                            sx={
                              item.active && activeVariant === "pill"
                                ? {
                                    bgcolor: "rgba(255,255,255,0.22)",
                                    color: "inherit",
                                  }
                                : { height: 20, fontSize: "0.7rem" }
                            }
                          />
                        ) : null}

                        {hasChildren ? (
                          isGroupOpen ? (
                            <ChevronUpIcon fontSize="small" />
                          ) : (
                            <ChevronDownIcon fontSize="small" />
                          )
                        ) : null}
                      </>
                    ) : null}
                  </ListItemButton>
                );

                return (
                  <Fragment key={`${item.href ?? ""}-${item.label}`}>
                    {isCollapsed ? (
                      <Tooltip title={item.label} placement="right" arrow>
                        <span>{itemButton}</span>
                      </Tooltip>
                    ) : (
                      itemButton
                    )}

                    {hasChildren && !isCollapsed ? (
                      <Collapse in={isGroupOpen} timeout="auto" unmountOnExit>
                        <MuiList
                          disablePadding
                          sx={{
                            pl: renderedIcon ? 4 : 2,
                            pt: 0.25,
                            display: "flex",
                            flexDirection: "column",
                            gap: 0.25,
                          }}
                        >
                          {item.children?.map((child) => (
                            <ListItemButton
                              key={`${child.href ?? ""}-${child.label}`}
                              component={child.href ? "a" : "button"}
                              href={child.href}
                              disabled={child.disabled}
                              selected={child.active}
                              onClick={child.onClick}
                              sx={{
                                borderRadius: 1.5,
                                py: 0.5,
                                px: 1.25,
                                color: "text.secondary",
                                ...getActiveSx(child.active),
                              }}
                            >
                              <ListItemText
                                primary={child.label}
                                slotProps={{
                                  primary: {
                                    variant: "body2",
                                    noWrap: true,
                                    sx: {
                                      fontSize: "0.8125rem",
                                      fontWeight: child.active ? 600 : 400,
                                    },
                                  },
                                }}
                              />
                              {child.badge !== undefined ? (
                                <Chip
                                  label={child.badge}
                                  size="small"
                                  color={
                                    badgeColorMap[child.badgeTone ?? "neutral"]
                                  }
                                  sx={{ height: 20, fontSize: "0.7rem" }}
                                />
                              ) : null}
                            </ListItemButton>
                          ))}
                        </MuiList>
                      </Collapse>
                    ) : null}
                  </Fragment>
                );
              })}
            </MuiList>
          </Box>
        ))}
      </Box>

      {footer && !isCollapsed ? (
        <Box
          sx={(theme) => ({
            p: isCompact ? 1.5 : 2,
            borderStyle: "solid",
            borderWidth: 0,
            borderTopWidth: "1px",
            borderColor: alpha(theme.palette.divider, 0.7),
          })}
        >
          {footer}
        </Box>
      ) : null}
    </Box>
  );
}
