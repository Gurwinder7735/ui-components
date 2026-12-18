import { alpha } from "@mui/material/styles";

export interface GlassTokens {
  canvas: string;
  backdrop: string;
  surface: string;
  surfaceElevated: string;
  surfaceSubtle: string;
  border: string;
  borderSubtle: string;
  blur: string;
  blurStrong: string;
  shadowSm: string;
  shadowMd: string;
  shadowLg: string;
}

/**
 * Returns light or dark Glassmorphism tokens tinted by the active theme's primary and secondary colors.
 */
export function getGlassTokens(
  mode: "light" | "dark",
  primaryColor: string,
  secondaryColor: string,
): GlassTokens {
  if (mode === "dark") {
    return {
      canvas: "#090E1A",
      backdrop: [
        `radial-gradient(at 15% 15%, ${alpha(primaryColor, 0.24)} 0px, transparent 52%)`,
        `radial-gradient(at 85% 20%, ${alpha(secondaryColor, 0.20)} 0px, transparent 50%)`,
        `radial-gradient(at 50% 90%, ${alpha(primaryColor, 0.14)} 0px, transparent 55%)`,
      ].join(", "),
      surface: "rgba(17, 24, 39, 0.62)",
      surfaceElevated: "rgba(24, 33, 52, 0.78)",
      surfaceSubtle: "rgba(17, 24, 39, 0.42)",
      border: "rgba(255, 255, 255, 0.14)",
      borderSubtle: "rgba(255, 255, 255, 0.08)",
      blur: "blur(16px) saturate(180%)",
      blurStrong: "blur(24px) saturate(200%)",
      shadowSm:
        "0 4px 20px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
      shadowMd:
        "0 10px 36px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
      shadowLg:
        "0 20px 56px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.15)",
    };
  }

  return {
    canvas: "#EEF4FB",
    backdrop: [
      `radial-gradient(at 12% 12%, ${alpha(primaryColor, 0.18)} 0px, transparent 52%)`,
      `radial-gradient(at 88% 18%, ${alpha(secondaryColor, 0.16)} 0px, transparent 50%)`,
      `radial-gradient(at 55% 92%, ${alpha(primaryColor, 0.11)} 0px, transparent 55%)`,
    ].join(", "),
    surface: "rgba(255, 255, 255, 0.68)",
    surfaceElevated: "rgba(255, 255, 255, 0.80)",
    surfaceSubtle: "rgba(255, 255, 255, 0.46)",
    border: "rgba(255, 255, 255, 0.64)",
    borderSubtle: "rgba(15, 23, 42, 0.08)",
    blur: "blur(16px) saturate(180%)",
    blurStrong: "blur(24px) saturate(200%)",
    shadowSm:
      "0 4px 16px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.78)",
    shadowMd:
      "0 8px 32px rgba(15, 23, 42, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.82)",
    shadowLg:
      "0 18px 48px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.88)",
  };
}
