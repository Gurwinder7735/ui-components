"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import type { ReactNode } from "react";
import { Heading } from "./Heading";
import { Stack } from "./Stack";
import { Surface } from "./Surface";
import { Text } from "./Text";

export interface FormSectionProps {
  title?: string;
  description?: string;
  children: ReactNode;
  actions?: ReactNode;
}

/**
 * Structured form section wrapper with header, fields area, and footer actions.
 */
export function FormSection({
  title,
  description,
  children,
  actions,
}: FormSectionProps) {
  return (
    <Surface variant="outlined" padding="lg">
      <Stack gap="md">
        {title || description ? (
          <Stack gap="xs">
            {title ? <Heading variant="h4">{title}</Heading> : null}
            {description ? (
              <Text variant="body-sm" tone="muted">
                {description}
              </Text>
            ) : null}
          </Stack>
        ) : null}

        <Stack gap="md">{children}</Stack>

        {actions ? (
          <>
            <Divider />
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              {actions}
            </Box>
          </>
        ) : null}
      </Stack>
    </Surface>
  );
}
