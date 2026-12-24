import type { Meta, StoryObj } from "@storybook/react-vite";
import { ImageUpload } from "./ImageUpload";
import { Stack } from "./Stack";

const sampleSvgUrl = (bg: string, title: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500"><rect width="800" height="500" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="36" font-weight="bold">${title}</text></svg>`,
  )}`;

const meta = {
  title: "Inputs/ImageUpload",
  component: ImageUpload,
  tags: ["autodocs"],
  args: {
    label: "Cover Image",
    helperText: "PNG, JPG, or WEBP up to 5MB",
    multiple: false,
    cropEnabled: true,
    autoOpenCrop: true,
    compress: true,
    compressionQuality: 0.8,
    circularCrop: false,
    ruleOfThirds: true,
  },
} satisfies Meta<typeof ImageUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const CompressedAutoUpload: Story = {
  args: {
    label: "Auto-Compressed Product Photos",
    helperText:
      "Automatically resizes (max 1600px) and compresses to WebP under 350 KB without opening the cropper",
    multiple: true,
    autoOpenCrop: false,
    compress: true,
    compressionQuality: 0.78,
    compressedMimeType: "image/webp",
    maxOutputWidth: 1600,
    maxOutputHeight: 1600,
    maxCompressedSizeBytes: 350 * 1024,
  },
};

export const AvatarCircularCrop: Story = {
  args: {
    label: "Profile Photo",
    helperText: "Square 1:1 circular avatar cropper",
    aspect: 1,
    circularCrop: true,
    previewSize: "md",
    defaultValue: [
      {
        id: "avatar-1",
        url: sampleSvgUrl("#2563EB", "Avatar"),
        name: "profile-photo.png",
        width: 500,
        height: 500,
        size: 142000,
      },
    ],
  },
};

export const MultipleProductGallery: Story = {
  render: () => (
    <Stack gap="md">
      <ImageUpload
        label="Product Gallery"
        helperText="Upload up to 6 images, crop individually, or click any photo to preview"
        multiple
        maxFiles={6}
        aspect={4 / 3}
        defaultValue={[
          {
            id: "gal-1",
            url: sampleSvgUrl("#0F172A", "Hero Shot"),
            name: "hero-shot.png",
            width: 800,
            height: 600,
            size: 215000,
          },
          {
            id: "gal-2",
            url: sampleSvgUrl("#059669", "Side Angle"),
            name: "side-angle.png",
            width: 800,
            height: 600,
            size: 194000,
          },
          {
            id: "gal-3",
            url: sampleSvgUrl("#7C3AED", "Detail View"),
            name: "detail-view.png",
            width: 800,
            height: 600,
            size: 178000,
          },
        ]}
      />
    </Stack>
  ),
};
