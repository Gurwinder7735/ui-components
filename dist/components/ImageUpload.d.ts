export interface ImageUploadItem {
    id: string;
    url: string;
    file?: File;
    name: string;
    size?: number;
    originalSize?: number;
    compressed?: boolean;
    width?: number;
    height?: number;
}
export interface ImageAspectPreset {
    label: string;
    value?: number;
}
export interface ImageUploadLabels {
    dropzoneTitle?: string;
    dropzoneMultipleTitle?: string;
    replace?: string;
    preview?: string;
    crop?: string;
    remove?: string;
    cropDialogTitle?: string;
    applyCrop?: string;
    applyAndNext?: string;
    skipCrop?: string;
    cancel?: string;
    zoom?: string;
    rotateLeft?: string;
    rotateRight?: string;
    reset?: string;
    compressOutput?: string;
    previous?: string;
    next?: string;
    close?: string;
}
export declare const defaultImageUploadLabels: Required<ImageUploadLabels>;
export interface ImageUploadProps {
    label?: string;
    helperText?: string;
    error?: string;
    value?: ImageUploadItem[];
    defaultValue?: ImageUploadItem[];
    onChange?: (items: ImageUploadItem[]) => void;
    multiple?: boolean;
    maxFiles?: number;
    maxSizeBytes?: number;
    accept?: string;
    disabled?: boolean;
    cropEnabled?: boolean;
    autoOpenCrop?: boolean;
    aspect?: number;
    aspectPresets?: ImageAspectPreset[];
    circularCrop?: boolean;
    ruleOfThirds?: boolean;
    outputMimeType?: "image/png" | "image/jpeg" | "image/webp";
    outputQuality?: number;
    compress?: boolean;
    compressionQuality?: number;
    compressedMimeType?: "image/png" | "image/jpeg" | "image/webp";
    maxCompressedSizeBytes?: number;
    maxOutputWidth?: number;
    maxOutputHeight?: number;
    previewSize?: "sm" | "md" | "lg";
    labels?: Partial<ImageUploadLabels>;
}
/**
 * Single and multi-image uploader with interactive react-image-crop modal,
 * zoom/rotation/aspect controls, thumbnail gallery, and lightbox previewer.
 */
export declare function ImageUpload({ label, helperText, error, value, defaultValue, onChange, multiple, maxFiles, maxSizeBytes, accept, disabled, cropEnabled, autoOpenCrop, aspect, aspectPresets, circularCrop, ruleOfThirds, outputMimeType, outputQuality, compress, compressionQuality, compressedMimeType, maxCompressedSizeBytes, maxOutputWidth, maxOutputHeight, previewSize, labels: customLabels, }: ImageUploadProps): import("react").JSX.Element;
//# sourceMappingURL=ImageUpload.d.ts.map