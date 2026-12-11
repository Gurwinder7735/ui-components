"use client";

import MuiAccordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import { useState, type ReactNode } from "react";
import { ChevronDownIcon } from "./icons";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

/**
 * Collapsible disclosure panels for FAQs and grouped details.
 */
export function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const initialOpen = items
    .filter((item) => item.defaultOpen)
    .map((item) => item.id);
  const [openIds, setOpenIds] = useState<string[]>(
    allowMultiple ? initialOpen : initialOpen.slice(0, 1),
  );

  function toggle(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  }

  return (
    <div>
      {items.map((item) => (
        <MuiAccordion
          key={item.id}
          expanded={openIds.includes(item.id)}
          onChange={() => toggle(item.id)}
          variant="outlined"
          disableGutters
        >
          <AccordionSummary expandIcon={<ChevronDownIcon />}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
              {item.title}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>{item.content}</AccordionDetails>
        </MuiAccordion>
      ))}
    </div>
  );
}
