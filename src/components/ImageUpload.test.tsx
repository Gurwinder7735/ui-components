import { fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ImageUpload, type ImageUploadItem } from "./ImageUpload";
import { renderWithTheme } from "../test/renderWithTheme";

beforeEach(() => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:mock-image-url");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  vi.stubGlobal(
    "Image",
    class MockImage {
      naturalWidth = 400;
      naturalHeight = 300;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_value: string) {
        queueMicrotask(() => {
          this.onload?.();
        });
      }
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ImageUpload", () => {
  it("opens the ReactCrop dialog on single image upload and emits item on Use Original", async () => {
    const onChange = vi.fn();
    const { container } = renderWithTheme(
      <ImageUpload label="Avatar" onChange={onChange} />,
    );

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(["fake-bytes"], "avatar.png", { type: "image/png" });
    fireEvent.change(fileInput, { target: { files: [file] } });

    expect(screen.getByText("Crop Image")).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: "Compress" })).toBeChecked();
    fireEvent.click(screen.getByRole("button", { name: "Use Original" }));

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            name: "avatar.png",
          }),
        ]),
      );
    });
  });

  it("compresses images on upload when autoOpenCrop is false and tracks byte savings", async () => {
    const drawImage = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      drawImage,
      imageSmoothingQuality: "high",
    } as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
      function (callback) {
        callback(new Blob(["small"], { type: "image/webp" }));
      },
    );

    const onChange = vi.fn();
    const { container } = renderWithTheme(
      <ImageUpload
        label="Banner"
        autoOpenCrop={false}
        compress
        compressionQuality={0.75}
        compressedMimeType="image/webp"
        onChange={onChange}
      />,
    );

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const rawFile = new File(["x".repeat(4000)], "banner.png", {
      type: "image/png",
    });
    fireEvent.change(fileInput, { target: { files: [rawFile] } });

    await waitFor(() => {
      expect(onChange).toHaveBeenCalledWith([
        expect.objectContaining({
          name: "banner.webp",
          originalSize: 4000,
          size: 5,
          compressed: true,
          width: 400,
          height: 300,
        }),
      ]);
    });

    expect(screen.getByText(/400 × 300 · 5 B \(-100%\)/)).toBeInTheDocument();
  });

  it("supports multiple images, maxFiles validation, and lightbox preview navigation", async () => {
    const onChange = vi.fn();
    const initial: ImageUploadItem[] = [
      { id: "1", url: "https://example.com/1.png", name: "photo-1.png", width: 800, height: 600 },
      { id: "2", url: "https://example.com/2.png", name: "photo-2.png", width: 800, height: 600 },
    ];

    renderWithTheme(
      <ImageUpload
        label="Gallery"
        multiple
        maxFiles={2}
        defaultValue={initial}
        onChange={onChange}
      />,
    );

    expect(screen.getByText("2 / 2")).toBeInTheDocument();
    expect(screen.getByText("photo-1.png")).toBeInTheDocument();
    expect(screen.getByText("photo-2.png")).toBeInTheDocument();

    // Open lightbox previewer and navigate to next image
    fireEvent.click(screen.getByRole("button", { name: "Preview photo-1.png" }));
    expect(screen.getByText("800 × 600 · 1 / 2")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next image" }));
    expect(screen.getByText("800 × 600 · 2 / 2")).toBeInTheDocument();

    // Remove an item
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    const removeButton = await screen.findByRole("button", { name: "Remove photo-1.png" });
    fireEvent.click(removeButton);
    expect(onChange).toHaveBeenCalledWith([initial[1]]);
  });

  it("shows an error when uploaded file exceeds maxSizeBytes", () => {
    const { container } = renderWithTheme(
      <ImageUpload label="Photo" maxSizeBytes={100} />,
    );

    const fileInput = container.querySelector('input[type="file"]') as HTMLInputElement;
    const bigFile = new File(["x".repeat(250)], "large.png", { type: "image/png" });
    fireEvent.change(fileInput, { target: { files: [bigFile] } });

    expect(screen.getByText(/exceeds maximum size/i)).toBeInTheDocument();
  });
});
