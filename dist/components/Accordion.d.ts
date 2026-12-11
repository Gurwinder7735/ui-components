import { type ReactNode } from "react";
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
export declare function Accordion({ items, allowMultiple }: AccordionProps): import("react").JSX.Element;
//# sourceMappingURL=Accordion.d.ts.map