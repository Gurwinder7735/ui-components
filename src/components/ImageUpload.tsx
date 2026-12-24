"use client";

import ChevronLeftRounded from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRounded from "@mui/icons-material/ChevronRightRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import CloudUploadRounded from "@mui/icons-material/CloudUploadRounded";
import CropRounded from "@mui/icons-material/CropRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import RestartAltRounded from "@mui/icons-material/RestartAltRounded";
import RotateLeftRounded from "@mui/icons-material/RotateLeftRounded";
import RotateRightRounded from "@mui/icons-material/RotateRightRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import ZoomInRounded from "@mui/icons-material/ZoomInRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import FormControlLabel from "@mui/material/FormControlLabel";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Slider from "@mui/material/Slider";
import Switch from "@mui/material/Switch";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type DragEvent,
} from "react";
import {
  ReactCrop,
  centerCrop,
  cropToCanvas,
  makeAspectCrop,
  type Crop,
  type PixelCrop,
} from "react-image-crop";
import { reactCropContainerSx } from "./imageCropStyles";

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

export const defaultImageUploadLabels: Required<ImageUploadLabels> = {
  dropzoneTitle: "Click or drag an image to upload",
  dropzoneMultipleTitle: "Click or drag images to upload",
  replace: "Replace",
  preview: "Preview",
  crop: "Crop",
  remove: "Remove",
  cropDialogTitle: "Crop Image",
  applyCrop: "Apply Crop",
  applyAndNext: "Apply & Next",
  skipCrop: "Use Original",
  cancel: "Cancel",
  zoom: "Zoom",
  rotateLeft: "Rotate left 90°",
  rotateRight: "Rotate right 90°",
  reset: "Reset",
  compressOutput: "Compress",
  previous: "Previous image",
  next: "Next image",
  close: "Close",
};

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

interface PendingCropEntry {
  id: string;
  url: string;
  name: string;
  mimeType: string;
  size?: number;
  replacingExisting: boolean;
}

const DEFAULT_ASPECT_PRESETS: ImageAspectPreset[] = [
  { label: "Free", value: undefined },
  { label: "1:1", value: 1 },
  { label: "4:3", value: 4 / 3 },
  { label: "16:9", value: 16 / 9 },
];

const previewSizePx: Record<"sm" | "md" | "lg", number> = {
  sm: 72,
  md: 104,
  lg: 140,
};

function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function createCenteredInitialCrop(
  mediaWidth: number,
  mediaHeight: number,
  aspect?: number,
): Crop {
  if (aspect) {
    return centerCrop(
      makeAspectCrop(
        {
          unit: "%",
          width: 85,
        },
        aspect,
        mediaWidth,
        mediaHeight,
      ),
      mediaWidth,
      mediaHeight,
    );
  }
  return {
    unit: "%",
    x: 10,
    y: 10,
    width: 80,
    height: 80,
  };
}

function resolveOutputMimeType(
  preferred?: "image/png" | "image/jpeg" | "image/webp",
  sourceMime?: string,
  compressing = false,
  compressedMimeType?: "image/png" | "image/jpeg" | "image/webp",
): "image/png" | "image/jpeg" | "image/webp" {
  if (compressing && compressedMimeType) return compressedMimeType;
  if (preferred) return preferred;
  if (compressing) {
    return "image/webp";
  }
  if (
    sourceMime === "image/jpeg" ||
    sourceMime === "image/png" ||
    sourceMime === "image/webp"
  ) {
    return sourceMime;
  }
  return "image/png";
}

function renameFileExtension(
  filename: string,
  mimeType: "image/png" | "image/jpeg" | "image/webp",
): string {
  const extMap: Record<"image/png" | "image/jpeg" | "image/webp", string> = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
  };
  const nextExt = extMap[mimeType];
  const dotIdx = filename.lastIndexOf(".");
  if (dotIdx <= 0) return `${filename}${nextExt}`;
  return `${filename.slice(0, dotIdx)}${nextExt}`;
}

function formatSizeWithSavings(item: Pick<ImageUploadItem, "size" | "originalSize" | "compressed">): string | null {
  const sizeText = formatFileSize(item.size);
  if (!sizeText) return null;
  if (
    item.compressed &&
    item.originalSize &&
    item.size &&
    item.originalSize > item.size
  ) {
    const savedPct = Math.max(
      1,
      Math.round(((item.originalSize - item.size) / item.originalSize) * 100),
    );
    return `${sizeText} (-${savedPct}%)`;
  }
  return sizeText;
}

function resizeCanvasToBounds(
  source: HTMLCanvasElement,
  maxWidth?: number,
  maxHeight?: number,
): HTMLCanvasElement {
  const widthScale = maxWidth && source.width > maxWidth ? maxWidth / source.width : 1;
  const heightScale =
    maxHeight && source.height > maxHeight ? maxHeight / source.height : 1;
  const scale = Math.min(widthScale, heightScale, 1);

  if (scale >= 1) return source;

  const scaled = document.createElement("canvas");
  scaled.width = Math.max(1, Math.round(source.width * scale));
  scaled.height = Math.max(1, Math.round(source.height * scale));
  const ctx = scaled.getContext("2d");
  if (!ctx) return source;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, scaled.width, scaled.height);
  return scaled;
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number,
): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (typeof canvas.toBlob !== "function") {
      resolve(null);
      return;
    }
    canvas.toBlob(resolve, mimeType, quality);
  });
}

async function encodeCanvasWithCompression(
  canvas: HTMLCanvasElement,
  options: {
    mimeType: "image/png" | "image/jpeg" | "image/webp";
    quality: number;
    maxBytes?: number;
  },
): Promise<{ blob: Blob | null; width: number; height: number }> {
  let workingCanvas = canvas;
  const baseQuality = Math.min(1, Math.max(0.1, options.quality));
  let blob = await canvasToBlob(workingCanvas, options.mimeType, baseQuality);

  if (!blob || !options.maxBytes || blob.size <= options.maxBytes) {
    return {
      blob,
      width: workingCanvas.width,
      height: workingCanvas.height,
    };
  }

  // Step 1: reduce encoding quality for lossy formats
  if (options.mimeType !== "image/png") {
    const qualitySteps = [0.72, 0.58, 0.45].filter((q) => q < baseQuality);
    for (const q of qualitySteps) {
      const candidate = await canvasToBlob(workingCanvas, options.mimeType, q);
      if (candidate) {
        blob = candidate;
        if (blob.size <= options.maxBytes) {
          return {
            blob,
            width: workingCanvas.width,
            height: workingCanvas.height,
          };
        }
      }
    }
  }

  // Step 2: iteratively scale dimensions down if still above target bytes
  const activeQuality = options.mimeType === "image/png" ? undefined : 0.65;
  for (let pass = 0; pass < 3 && blob.size > options.maxBytes; pass += 1) {
    const ratio = Math.max(
      0.45,
      Math.min(0.85, Math.sqrt(options.maxBytes / blob.size) * 0.92),
    );
    const nextWidth = Math.max(32, Math.round(workingCanvas.width * ratio));
    const nextHeight = Math.max(32, Math.round(workingCanvas.height * ratio));
    if (nextWidth === workingCanvas.width && nextHeight === workingCanvas.height) {
      break;
    }
    const nextCanvas = document.createElement("canvas");
    nextCanvas.width = nextWidth;
    nextCanvas.height = nextHeight;
    const ctx = nextCanvas.getContext("2d");
    if (!ctx) break;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(workingCanvas, 0, 0, nextWidth, nextHeight);
    const candidate = await canvasToBlob(
      nextCanvas,
      options.mimeType,
      activeQuality,
    );
    if (!candidate) break;
    workingCanvas = nextCanvas;
    blob = candidate;
  }

  return {
    blob,
    width: workingCanvas.width,
    height: workingCanvas.height,
  };
}

async function compressImageFile(
  file: File,
  options: {
    mimeType: "image/png" | "image/jpeg" | "image/webp";
    quality: number;
    maxWidth?: number;
    maxHeight?: number;
    maxBytes?: number;
  },
): Promise<{
  file: File;
  width?: number;
  height?: number;
  compressed: boolean;
}> {
  if (file.type === "image/svg+xml" || file.type === "image/gif") {
    return { file, compressed: false };
  }

  const tempUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement | null>((resolve) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => resolve(null);
      el.src = tempUrl;
    });

    if (!img || !img.naturalWidth || !img.naturalHeight) {
      return { file, compressed: false };
    }

    const baseCanvas = document.createElement("canvas");
    baseCanvas.width = img.naturalWidth;
    baseCanvas.height = img.naturalHeight;
    const ctx = baseCanvas.getContext("2d");
    if (!ctx) {
      return {
        file,
        width: img.naturalWidth,
        height: img.naturalHeight,
        compressed: false,
      };
    }

    ctx.drawImage(img, 0, 0);
    const bounded = resizeCanvasToBounds(
      baseCanvas,
      options.maxWidth,
      options.maxHeight,
    );
    const encoded = await encodeCanvasWithCompression(bounded, {
      mimeType: options.mimeType,
      quality: options.quality,
      maxBytes: options.maxBytes,
    });

    if (!encoded.blob) {
      return {
        file,
        width: img.naturalWidth,
        height: img.naturalHeight,
        compressed: false,
      };
    }

    const wasResized =
      encoded.width < img.naturalWidth || encoded.height < img.naturalHeight;
    const shouldKeepOriginal =
      !wasResized &&
      encoded.blob.size >= file.size &&
      (!options.maxBytes || file.size <= options.maxBytes);

    if (shouldKeepOriginal) {
      return {
        file,
        width: img.naturalWidth,
        height: img.naturalHeight,
        compressed: false,
      };
    }

    const nextName =
      file.type === options.mimeType
        ? file.name
        : renameFileExtension(file.name, options.mimeType);
    const compressedFile = new File([encoded.blob], nextName, {
      type: options.mimeType,
    });

    return {
      file: compressedFile,
      width: encoded.width,
      height: encoded.height,
      compressed: true,
    };
  } finally {
    URL.revokeObjectURL(tempUrl);
  }
}

function readImageDimensions(
  url: string,
): Promise<{ width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () =>
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

/**
 * Single and multi-image uploader with interactive react-image-crop modal,
 * zoom/rotation/aspect controls, thumbnail gallery, and lightbox previewer.
 */
export function ImageUpload({
  label,
  helperText,
  error,
  value,
  defaultValue = [],
  onChange,
  multiple = false,
  maxFiles,
  maxSizeBytes,
  accept = "image/*",
  disabled = false,
  cropEnabled = true,
  autoOpenCrop = true,
  aspect,
  aspectPresets = DEFAULT_ASPECT_PRESETS,
  circularCrop = false,
  ruleOfThirds = true,
  outputMimeType,
  outputQuality = 0.92,
  compress = true,
  compressionQuality = 0.8,
  compressedMimeType,
  maxCompressedSizeBytes,
  maxOutputWidth,
  maxOutputHeight,
  previewSize = "md",
  labels: customLabels,
}: ImageUploadProps) {
  const theme = useTheme();
  const labels = { ...defaultImageUploadLabels, ...customLabels };

  const inputRef = useRef<HTMLInputElement>(null);
  const cropImgRef = useRef<HTMLImageElement>(null);
  const ownedUrlsRef = useRef<Set<string>>(new Set());

  const [internalItems, setInternalItems] =
    useState<ImageUploadItem[]>(defaultValue);
  const isControlled = value !== undefined;
  const items = isControlled ? value : internalItems;

  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const [cropQueue, setCropQueue] = useState<PendingCropEntry[]>([]);
  const [cropTotalCount, setCropTotalCount] = useState(0);
  const [crop, setCrop] = useState<Crop>();
  const [completedCrop, setCompletedCrop] = useState<PixelCrop>();
  const [selectedAspect, setSelectedAspect] = useState<number | undefined>(
    aspect,
  );
  const [zoom, setZoom] = useState(1);
  const [rotate, setRotate] = useState(0);
  const [compressInDialog, setCompressInDialog] = useState(compress);
  const [applyingCrop, setApplyingCrop] = useState(false);

  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  useEffect(() => {
    setSelectedAspect(aspect);
  }, [aspect]);

  useEffect(() => {
    setCompressInDialog(compress);
  }, [compress]);

  useEffect(() => {
    const owned = ownedUrlsRef.current;
    return () => {
      owned.forEach((url) => URL.revokeObjectURL(url));
      owned.clear();
    };
  }, []);

  const createOwnedUrl = (blob: Blob): string => {
    const url = URL.createObjectURL(blob);
    ownedUrlsRef.current.add(url);
    return url;
  };

  const revokeIfOwned = (url: string) => {
    if (ownedUrlsRef.current.has(url)) {
      URL.revokeObjectURL(url);
      ownedUrlsRef.current.delete(url);
    }
  };

  const commitItems = (next: ImageUploadItem[]) => {
    if (!isControlled) {
      setInternalItems(next);
    }
    onChange?.(next);
  };

  const activeCropEntry = cropQueue[0] ?? null;

  const resetCropTransforms = () => {
    setZoom(1);
    setRotate(0);
    setSelectedAspect(aspect);
    if (cropImgRef.current) {
      const { width, height } = cropImgRef.current;
      const next = createCenteredInitialCrop(width, height, aspect);
      setCrop(next);
    }
  };

  const openCropQueue = (entries: PendingCropEntry[]) => {
    if (entries.length === 0) return;
    setZoom(1);
    setRotate(0);
    setSelectedAspect(aspect);
    setCompressInDialog(compress);
    setCrop(undefined);
    setCompletedCrop(undefined);
    setCropTotalCount(entries.length);
    setCropQueue(entries);
  };

  const advanceCropQueue = () => {
    setCropQueue((prev) => {
      const [, ...rest] = prev;
      if (rest.length === 0) {
        setCropTotalCount(0);
      }
      return rest;
    });
    setZoom(1);
    setRotate(0);
    setCrop(undefined);
    setCompletedCrop(undefined);
  };

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0 || disabled) return;
    setLocalError(null);

    const rawFiles = Array.from(fileList);
    const validFiles: File[] = [];

    for (const file of rawFiles) {
      if (accept === "image/*" && file.type && !file.type.startsWith("image/")) {
        setLocalError(`"${file.name}" is not a supported image file.`);
        continue;
      }
      if (maxSizeBytes && file.size > maxSizeBytes) {
        setLocalError(
          `"${file.name}" exceeds maximum size of ${formatFileSize(maxSizeBytes)}.`,
        );
        continue;
      }
      validFiles.push(file);
    }

    if (validFiles.length === 0) return;

    const limitedFiles = multiple
      ? maxFiles !== undefined
        ? validFiles.slice(0, Math.max(0, maxFiles - items.length))
        : validFiles
      : [validFiles[0]];

    if (multiple && maxFiles !== undefined && limitedFiles.length === 0) {
      setLocalError(`Maximum of ${maxFiles} images reached.`);
      return;
    }

    if (cropEnabled && autoOpenCrop) {
      const entries: PendingCropEntry[] = limitedFiles.map((file, idx) => ({
        id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        url: createOwnedUrl(file),
        name: file.name,
        mimeType: file.type,
        size: file.size,
        replacingExisting: false,
      }));
      openCropQueue(entries);
      return;
    }

    const uploaded: ImageUploadItem[] = await Promise.all(
      limitedFiles.map(async (file, idx) => {
        const itemId = `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`;
        if (compress) {
          const targetMime = resolveOutputMimeType(
            outputMimeType,
            file.type,
            true,
            compressedMimeType,
          );
          const result = await compressImageFile(file, {
            mimeType: targetMime,
            quality: compressionQuality,
            maxWidth: maxOutputWidth,
            maxHeight: maxOutputHeight,
            maxBytes: maxCompressedSizeBytes,
          });
          const url = createOwnedUrl(result.file);
          const dims =
            result.width && result.height
              ? { width: result.width, height: result.height }
              : await readImageDimensions(url);
          return {
            id: itemId,
            url,
            file: result.file,
            name: result.file.name,
            size: result.file.size,
            originalSize: file.size,
            compressed: result.compressed,
            width: dims?.width,
            height: dims?.height,
          };
        }

        const url = createOwnedUrl(file);
        const dims = await readImageDimensions(url);
        return {
          id: itemId,
          url,
          file,
          name: file.name,
          size: file.size,
          originalSize: file.size,
          compressed: false,
          width: dims?.width,
          height: dims?.height,
        };
      }),
    );

    if (multiple) {
      commitItems([...items, ...uploaded]);
    } else {
      items.forEach((old) => revokeIfOwned(old.url));
      commitItems(uploaded);
    }
  };

  const handleApplyCrop = async () => {
    if (!activeCropEntry || !cropImgRef.current) return;
    const imgEl = cropImgRef.current;
    const pixelCrop: PixelCrop =
      completedCrop && completedCrop.width > 0 && completedCrop.height > 0
        ? completedCrop
        : {
            unit: "px",
            x: 0,
            y: 0,
            width: imgEl.width,
            height: imgEl.height,
          };

    setApplyingCrop(true);
    try {
      const rawCanvas = document.createElement("canvas");
      await cropToCanvas(imgEl, rawCanvas, pixelCrop, zoom, rotate);

      const boundedCanvas = resizeCanvasToBounds(
        rawCanvas,
        maxOutputWidth,
        maxOutputHeight,
      );

      const targetMime = resolveOutputMimeType(
        outputMimeType,
        activeCropEntry.mimeType,
        compressInDialog,
        compressedMimeType,
      );
      const targetQuality = compressInDialog
        ? compressionQuality
        : outputQuality;

      const encoded = await encodeCanvasWithCompression(boundedCanvas, {
        mimeType: targetMime,
        quality: targetQuality,
        maxBytes: compressInDialog ? maxCompressedSizeBytes : undefined,
      });

      if (!encoded.blob) {
        throw new Error("Could not export cropped image.");
      }

      const nextName =
        activeCropEntry.mimeType === targetMime
          ? activeCropEntry.name
          : renameFileExtension(activeCropEntry.name, targetMime);
      const croppedFile = new File([encoded.blob], nextName, {
        type: targetMime,
      });
      const croppedUrl = createOwnedUrl(croppedFile);

      const nextItem: ImageUploadItem = {
        id: activeCropEntry.id,
        url: croppedUrl,
        file: croppedFile,
        name: croppedFile.name,
        size: croppedFile.size,
        originalSize: activeCropEntry.size,
        compressed: compressInDialog,
        width: encoded.width,
        height: encoded.height,
      };

      if (activeCropEntry.replacingExisting) {
        const updated = items.map((item) => {
          if (item.id !== activeCropEntry.id) return item;
          revokeIfOwned(item.url);
          return nextItem;
        });
        commitItems(updated);
      } else {
        revokeIfOwned(activeCropEntry.url);
        if (multiple) {
          commitItems([...items, nextItem]);
        } else {
          items.forEach((old) => revokeIfOwned(old.url));
          commitItems([nextItem]);
        }
      }

      advanceCropQueue();
    } catch {
      setLocalError(
        "Unable to crop this image (it may be blocked by cross-origin restrictions).",
      );
      advanceCropQueue();
    } finally {
      setApplyingCrop(false);
    }
  };

  const handleSkipCrop = async () => {
    if (!activeCropEntry) return;
    if (!activeCropEntry.replacingExisting) {
      const dims = await readImageDimensions(activeCropEntry.url);
      let file: File | undefined;
      try {
        const resp = await fetch(activeCropEntry.url);
        const blob = await resp.blob();
        file = new File([blob], activeCropEntry.name, {
          type: blob.type || activeCropEntry.mimeType || "image/png",
        });
      } catch {
        file = undefined;
      }
      const nextItem: ImageUploadItem = {
        id: activeCropEntry.id,
        url: activeCropEntry.url,
        file,
        name: activeCropEntry.name,
        size: activeCropEntry.size,
        width: dims?.width,
        height: dims?.height,
      };
      if (multiple) {
        commitItems([...items, nextItem]);
      } else {
        items.forEach((old) => revokeIfOwned(old.url));
        commitItems([nextItem]);
      }
    }
    advanceCropQueue();
  };

  const handleCancelCrop = () => {
    cropQueue.forEach((entry) => {
      if (!entry.replacingExisting) {
        revokeIfOwned(entry.url);
      }
    });
    setCropQueue([]);
    setCropTotalCount(0);
  };

  const handleRemoveItem = (id: string) => {
    const target = items.find((i) => i.id === id);
    if (target) {
      revokeIfOwned(target.url);
    }
    commitItems(items.filter((i) => i.id !== id));
    if (previewIndex !== null) {
      setPreviewIndex(null);
    }
  };

  const openRecrop = (item: ImageUploadItem) => {
    openCropQueue([
      {
        id: item.id,
        url: item.url,
        name: item.name,
        mimeType: item.file?.type ?? "image/png",
        size: item.size,
        replacingExisting: true,
      },
    ]);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    handleFilesSelected(e.dataTransfer.files);
  };

  const resolvedAspectPresets = useMemo(
    () => (aspect === undefined ? aspectPresets : []),
    [aspect, aspectPresets],
  );

  const canAddMore =
    !disabled &&
    (multiple ? maxFiles === undefined || items.length < maxFiles : true);

  const displayedError = error ?? localError;
  const thumbPx = previewSizePx[previewSize];
  const singleItem = !multiple ? items[0] : undefined;
  const previewItem =
    previewIndex !== null && items[previewIndex] ? items[previewIndex] : null;
  const cropQueueNumber =
    cropTotalCount > 1 ? cropTotalCount - cropQueue.length + 1 : 0;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
      {label ? (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            {label}
          </Typography>
          {multiple && maxFiles !== undefined ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {items.length} / {maxFiles}
            </Typography>
          ) : null}
        </Box>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(event) => {
          handleFilesSelected(event.target.files);
          event.target.value = "";
        }}
      />

      {/* Single image preview card OR dropzone */}
      {!multiple && singleItem ? (
        <Paper
          variant="outlined"
          sx={{
            p: 1.5,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.75, minWidth: 0 }}>
            <Box
              component="img"
              src={singleItem.url}
              alt={singleItem.name}
              onClick={() => setPreviewIndex(0)}
              sx={{
                width: thumbPx,
                height: thumbPx,
                objectFit: "cover",
                borderRadius: circularCrop ? "50%" : 1.5,
                border: 1,
                borderColor: "divider",
                cursor: "pointer",
                flexShrink: 0,
              }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {singleItem.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {[
                  singleItem.width && singleItem.height
                    ? `${singleItem.width} × ${singleItem.height}`
                    : null,
                  formatSizeWithSavings(singleItem),
                ]
                  .filter(Boolean)
                  .join(" · ") || "Ready"}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
            <Tooltip title={labels.preview}>
              <IconButton
                size="small"
                aria-label={labels.preview}
                onClick={() => setPreviewIndex(0)}
              >
                <VisibilityRounded fontSize="small" />
              </IconButton>
            </Tooltip>
            {cropEnabled ? (
              <Tooltip title={labels.crop}>
                <IconButton
                  size="small"
                  aria-label={labels.crop}
                  disabled={disabled}
                  onClick={() => openRecrop(singleItem)}
                >
                  <CropRounded fontSize="small" />
                </IconButton>
              </Tooltip>
            ) : null}
            <Button
              size="small"
              variant="outlined"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
            >
              {labels.replace}
            </Button>
            <Tooltip title={labels.remove}>
              <IconButton
                size="small"
                color="error"
                aria-label={labels.remove}
                disabled={disabled}
                onClick={() => handleRemoveItem(singleItem.id)}
              >
                <DeleteOutlineRounded fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Paper>
      ) : null}

      {/* Dropzone (shown when single is empty, or always in multiple mode while under maxFiles) */}
      {(multiple || !singleItem) && canAddMore ? (
        <Box
          role="button"
          tabIndex={disabled ? -1 : 0}
          onClick={() => !disabled && inputRef.current?.click()}
          onKeyDown={(event) => {
            if (!disabled && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          sx={{
            border: "1.5px dashed",
            borderColor: displayedError
              ? "error.main"
              : isDragging
                ? "primary.main"
                : "divider",
            borderRadius: 2,
            p: 2.5,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 0.75,
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.6 : 1,
            bgcolor: isDragging
              ? alpha(theme.palette.primary.main, 0.06)
              : "background.paper",
            transition: "border-color 150ms ease, background-color 150ms ease",
            "&:hover": disabled
              ? undefined
              : { borderColor: "primary.main" },
          }}
        >
          <CloudUploadRounded sx={{ color: "primary.main", fontSize: 28 }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {multiple ? labels.dropzoneMultipleTitle : labels.dropzoneTitle}
          </Typography>
          {helperText ? (
            <Typography variant="caption" color="text.secondary">
              {helperText}
            </Typography>
          ) : null}
        </Box>
      ) : null}

      {/* Multi-image gallery grid */}
      {multiple && items.length > 0 ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: `repeat(auto-fill, minmax(${Math.max(120, thumbPx + 24)}px, 1fr))`,
            gap: 1.5,
          }}
        >
          {items.map((item, idx) => (
            <Paper
              key={item.id}
              variant="outlined"
              sx={{
                borderRadius: 2,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box
                sx={{
                  position: "relative",
                  height: thumbPx + 16,
                  bgcolor: alpha(theme.palette.common.black, 0.04),
                  cursor: "pointer",
                }}
                onClick={() => setPreviewIndex(idx)}
              >
                <Box
                  component="img"
                  src={item.url}
                  alt={item.name}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Box>

              <Box
                sx={{
                  px: 1,
                  py: 0.75,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 0.5,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      fontWeight: 600,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.name}
                  </Typography>
                  {item.width || item.size ? (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ fontSize: "0.68rem", display: "block" }}
                    >
                      {[
                        item.width && item.height
                          ? `${item.width}×${item.height}`
                          : null,
                        formatSizeWithSavings(item),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </Typography>
                  ) : null}
                </Box>

                <Box sx={{ display: "inline-flex", flexShrink: 0 }}>
                  <Tooltip title={labels.preview}>
                    <IconButton
                      size="small"
                      aria-label={`${labels.preview} ${item.name}`}
                      onClick={() => setPreviewIndex(idx)}
                    >
                      <VisibilityRounded sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                  {cropEnabled ? (
                    <Tooltip title={labels.crop}>
                      <IconButton
                        size="small"
                        aria-label={`${labels.crop} ${item.name}`}
                        disabled={disabled}
                        onClick={() => openRecrop(item)}
                      >
                        <CropRounded sx={{ fontSize: 16 }} />
                      </IconButton>
                    </Tooltip>
                  ) : null}
                  <Tooltip title={labels.remove}>
                    <IconButton
                      size="small"
                      color="error"
                      aria-label={`${labels.remove} ${item.name}`}
                      disabled={disabled}
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      <DeleteOutlineRounded sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>
            </Paper>
          ))}
        </Box>
      ) : null}

      {displayedError ? (
        <Typography variant="caption" color="error">
          {displayedError}
        </Typography>
      ) : helperText && !canAddMore ? (
        <Typography variant="caption" color="text.secondary">
          {helperText}
        </Typography>
      ) : null}

      {/* Cropper Modal */}
      <Dialog
        open={Boolean(activeCropEntry)}
        onClose={handleCancelCrop}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
              {labels.cropDialogTitle}
            </Typography>
            {cropQueueNumber > 0 ? (
              <Chip
                size="small"
                label={`${cropQueueNumber} of ${cropTotalCount}`}
              />
            ) : null}
          </Box>
          <IconButton
            size="small"
            aria-label={labels.close}
            onClick={handleCancelCrop}
          >
            <CloseRounded fontSize="small" />
          </IconButton>
        </DialogTitle>

        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {activeCropEntry ? (
            <>
              <Box sx={reactCropContainerSx}>
                <ReactCrop
                  crop={crop}
                  onChange={(_pixel, percentCrop) => setCrop(percentCrop)}
                  onComplete={(c) => setCompletedCrop(c)}
                  aspect={selectedAspect}
                  circularCrop={circularCrop}
                  ruleOfThirds={ruleOfThirds}
                  minWidth={24}
                  minHeight={24}
                >
                  <img
                    ref={cropImgRef}
                    src={activeCropEntry.url}
                    alt={activeCropEntry.name}
                    crossOrigin="anonymous"
                    style={{
                      transform: `scale(${zoom}) rotate(${rotate}deg)`,
                      transition: "transform 120ms ease",
                    }}
                    onLoad={(e) => {
                      const { width, height } = e.currentTarget;
                      setCrop(
                        createCenteredInitialCrop(
                          width,
                          height,
                          selectedAspect,
                        ),
                      );
                    }}
                  />
                </ReactCrop>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                {resolvedAspectPresets.length > 0 ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, flexWrap: "wrap" }}>
                    {resolvedAspectPresets.map((preset) => {
                      const active = selectedAspect === preset.value;
                      return (
                        <Chip
                          key={preset.label}
                          label={preset.label}
                          size="small"
                          color={active ? "primary" : "default"}
                          variant={active ? "filled" : "outlined"}
                          onClick={() => {
                            setSelectedAspect(preset.value);
                            if (cropImgRef.current) {
                              const { width, height } = cropImgRef.current;
                              setCrop(
                                createCenteredInitialCrop(
                                  width,
                                  height,
                                  preset.value,
                                ),
                              );
                            }
                          }}
                        />
                      );
                    })}
                  </Box>
                ) : (
                  <span />
                )}

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    flex: 1,
                    minWidth: 200,
                    maxWidth: 340,
                  }}
                >
                  <ZoomInRounded fontSize="small" color="action" />
                  <Slider
                    size="small"
                    aria-label={labels.zoom}
                    value={zoom}
                    min={1}
                    max={3}
                    step={0.05}
                    onChange={(_e, val) =>
                      setZoom(Array.isArray(val) ? val[0] : val)
                    }
                  />
                  <Tooltip title={labels.rotateLeft}>
                    <IconButton
                      size="small"
                      aria-label={labels.rotateLeft}
                      onClick={() => setRotate((r) => r - 90)}
                    >
                      <RotateLeftRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={labels.rotateRight}>
                    <IconButton
                      size="small"
                      aria-label={labels.rotateRight}
                      onClick={() => setRotate((r) => r + 90)}
                    >
                      <RotateRightRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title={labels.reset}>
                    <IconButton
                      size="small"
                      aria-label={labels.reset}
                      onClick={resetCropTransforms}
                    >
                      <RestartAltRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <FormControlLabel
                    control={
                      <Switch
                        size="small"
                        checked={compressInDialog}
                        onChange={(e) => setCompressInDialog(e.target.checked)}
                      />
                    }
                    label={
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {labels.compressOutput}
                      </Typography>
                    }
                    sx={{ ml: 0.5, mr: 0 }}
                  />
                </Box>
              </Box>
            </>
          ) : null}
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button variant="text" color="inherit" onClick={handleCancelCrop}>
            {labels.cancel}
          </Button>
          {activeCropEntry && !activeCropEntry.replacingExisting ? (
            <Button variant="outlined" onClick={handleSkipCrop}>
              {labels.skipCrop}
            </Button>
          ) : null}
          <Button
            variant="contained"
            disabled={applyingCrop}
            onClick={handleApplyCrop}
          >
            {cropQueue.length > 1 ? labels.applyAndNext : labels.applyCrop}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Lightbox Image Previewer Modal */}
      <Dialog
        open={Boolean(previewItem)}
        onClose={() => setPreviewIndex(null)}
        maxWidth="md"
        fullWidth
      >
        {previewItem ? (
          <>
            <DialogTitle
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 600,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {previewItem.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {[
                    previewItem.width && previewItem.height
                      ? `${previewItem.width} × ${previewItem.height}`
                      : null,
                    formatSizeWithSavings(previewItem),
                    items.length > 1 && previewIndex !== null
                      ? `${previewIndex + 1} / ${items.length}`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </Typography>
              </Box>
              <IconButton
                size="small"
                aria-label={labels.close}
                onClick={() => setPreviewIndex(null)}
              >
                <CloseRounded fontSize="small" />
              </IconButton>
            </DialogTitle>

            <DialogContent
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                py: 2,
              }}
            >
              {items.length > 1 && previewIndex !== null ? (
                <IconButton
                  aria-label={labels.previous}
                  onClick={() =>
                    setPreviewIndex(
                      (previewIndex - 1 + items.length) % items.length,
                    )
                  }
                  sx={{ mr: 1 }}
                >
                  <ChevronLeftRounded />
                </IconButton>
              ) : null}

              <Box
                component="img"
                src={previewItem.url}
                alt={previewItem.name}
                sx={{
                  maxWidth: "100%",
                  maxHeight: "65vh",
                  objectFit: "contain",
                  borderRadius: 2,
                }}
              />

              {items.length > 1 && previewIndex !== null ? (
                <IconButton
                  aria-label={labels.next}
                  onClick={() =>
                    setPreviewIndex((previewIndex + 1) % items.length)
                  }
                  sx={{ ml: 1 }}
                >
                  <ChevronRightRounded />
                </IconButton>
              ) : null}
            </DialogContent>
          </>
        ) : null}
      </Dialog>
    </Box>
  );
}
