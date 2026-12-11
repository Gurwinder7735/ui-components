import type { ReactNode } from "react";
export interface LoadingOverlayProps {
    loading: boolean;
    label?: string;
    description?: string;
    fullScreen?: boolean;
    blur?: boolean;
    children?: ReactNode;
}
/**
 * Translucent blocking overlay loader for containers or full-screen operations.
 */
export declare function LoadingOverlay({ loading, label, description, fullScreen, blur, children, }: LoadingOverlayProps): import("react").JSX.Element;
//# sourceMappingURL=LoadingOverlay.d.ts.map