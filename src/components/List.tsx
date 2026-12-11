"use client";

import Divider from "@mui/material/Divider";
import MuiList from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { Fragment } from "react";
import { Avatar } from "./Avatar";

export interface ListItemData {
  id: string;
  title: string;
  subtitle?: string;
  meta?: string;
  avatarName?: string;
  onClick?: () => void;
}

export interface ListProps {
  items: ListItemData[];
  divided?: boolean;
}

/**
 * Structured vertical list for activity feeds, members, or settings rows.
 */
export function List({ items, divided = true }: ListProps) {
  return (
    <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
      <MuiList disablePadding>
        {items.map((item, idx) => {
          const content = (
            <>
              {item.avatarName ? (
                <ListItemAvatar>
                  <Avatar name={item.avatarName} size="sm" />
                </ListItemAvatar>
              ) : null}
              <ListItemText
                primary={item.title}
                secondary={item.subtitle}
              />
              {item.meta ? (
                <Typography variant="caption" color="text.secondary">
                  {item.meta}
                </Typography>
              ) : null}
            </>
          );

          return (
            <Fragment key={item.id}>
              {item.onClick ? (
                <ListItemButton onClick={item.onClick}>
                  {content}
                </ListItemButton>
              ) : (
                <ListItem>{content}</ListItem>
              )}
              {divided && idx < items.length - 1 ? <Divider /> : null}
            </Fragment>
          );
        })}
      </MuiList>
    </Paper>
  );
}
