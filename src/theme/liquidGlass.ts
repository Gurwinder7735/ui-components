import { alpha } from "@mui/material/styles";

export interface LiquidGlassTokens {
  canvas: string;
  backdrop: string;
  surface: string;
  surfaceElevated: string;
  surfaceSubtle: string;
  sheen: string;
  sheenElevated: string;
  border: string;
  borderSubtle: string;
  blur: string;
  blurStrong: string;
  shadowSm: string;
  shadowMd: string;
  shadowLg: string;
  pillShadow: string;
}

/**
 * Returns light or dark Liquid Glass optical tokens (clear refractive lenses,
 * diagonal specular sheen, asymmetric rim lighting, and vibrant aurora backdrop).
 */
export function getLiquidGlassTokens(
  mode: "light" | "dark",
  primaryColor: string,
  secondaryColor: string,
): LiquidGlassTokens {
  if (mode === "dark") {
    return {
      canvas: "#060913",
      backdrop: [
        `radial-gradient(at 10% 12%, ${alpha(primaryColor, 0.34)} 0px, transparent 50%)`,
        `radial-gradient(at 88% 14%, ${alpha(secondaryColor, 0.30)} 0px, transparent 48%)`,
        `radial-gradient(at 72% 85%, ${alpha(primaryColor, 0.22)} 0px, transparent 52%)`,
        `radial-gradient(at 20% 88%, ${alpha(secondaryColor, 0.16)} 0px, transparent 50%)`,
      ].join(", "),
      surface: "rgba(22, 30, 48, 0.44)",
      surfaceElevated: "rgba(30, 41, 66, 0.58)",
      surfaceSubtle: "rgba(255, 255, 255, 0.06)",
      sheen:
        "linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.03) 48%, rgba(255, 255, 255, 0.09) 100%)",
      sheenElevated:
        "linear-gradient(135deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.12) 100%)",
      border: "rgba(255, 255, 255, 0.22)",
      borderSubtle: "rgba(255, 255, 255, 0.10)",
      blur: "blur(24px) saturate(210%)",
      blurStrong: "blur(32px) saturate(225%)",
      shadowSm:
        "0 6px 20px rgba(0, 0, 0, 0.30), inset 0 1.5px 1px rgba(255, 255, 255, 0.26), inset 0 -1px 1px rgba(255, 255, 255, 0.06)",
      shadowMd:
        "0 14px 40px rgba(0, 0, 0, 0.38), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.28), inset 0 -1.5px 1px rgba(255, 255, 255, 0.07)",
      shadowLg:
        "0 24px 64px rgba(0, 0, 0, 0.52), inset 0 2px 1.5px rgba(255, 255, 255, 0.32), inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.08)",
      pillShadow:
        "0 4px 16px rgba(0, 0, 0, 0.26), inset 0 1.5px 1px rgba(255, 255, 255, 0.32)",
    };
  }

  return {
    canvas: "#E9F1FB",
    backdrop: [
      `radial-gradient(at 10% 10%, ${alpha(primaryColor, 0.26)} 0px, transparent 50%)`,
      `radial-gradient(at 88% 16%, ${alpha(secondaryColor, 0.24)} 0px, transparent 48%)`,
      `radial-gradient(at 70% 88%, ${alpha(primaryColor, 0.16)} 0px, transparent 52%)`,
      `radial-gradient(at 18% 85%, ${alpha(secondaryColor, 0.14)} 0px, transparent 48%)`,
    ].join(", "),
    surface: "rgba(255, 255, 255, 0.44)",
    surfaceElevated: "rgba(255, 255, 255, 0.62)",
    surfaceSubtle: "rgba(255, 255, 255, 0.30)",
    sheen:
      "linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(255, 255, 255, 0.16) 52%, rgba(255, 255, 255, 0.36) 100%)",
    sheenElevated:
      "linear-gradient(135deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.24) 52%, rgba(255, 255, 255, 0.46) 100%)",
    border: "rgba(255, 255, 255, 0.74)",
    borderSubtle: "rgba(15, 23, 42, 0.09)",
    blur: "blur(24px) saturate(210%)",
    blurStrong: "blur(32px) saturate(225%)",
    shadowSm:
      "0 6px 20px rgba(15, 23, 42, 0.07), inset 0 1.5px 1px rgba(255, 255, 255, 0.92), inset 0 -1px 1px rgba(255, 255, 255, 0.35)",
    shadowMd:
      "0 12px 36px rgba(15, 23, 42, 0.10), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.95), inset 0 -1.5px 1px rgba(255, 255, 255, 0.42)",
    shadowLg:
      "0 22px 56px rgba(15, 23, 42, 0.15), inset 0 2px 1.5px rgba(255, 255, 255, 0.96), inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.46)",
    pillShadow:
      "0 4px 14px rgba(15, 23, 42, 0.08), inset 0 1.5px 1px rgba(255, 255, 255, 0.95)",
  };
}
