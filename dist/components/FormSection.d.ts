import type { ReactNode } from "react";
export interface FormSectionProps {
    title?: string;
    description?: string;
    children: ReactNode;
    actions?: ReactNode;
}
/**
 * Structured form section wrapper with header, fields area, and footer actions.
 */
export declare function FormSection({ title, description, children, actions, }: FormSectionProps): import("react").JSX.Element;
//# sourceMappingURL=FormSection.d.ts.map