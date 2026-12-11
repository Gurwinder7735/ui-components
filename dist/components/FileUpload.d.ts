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
export declare function FileUpload({ label, accept, multiple, helperText, error, disabled, onFilesChange, }: FileUploadProps): import("react").JSX.Element;
//# sourceMappingURL=FileUpload.d.ts.map