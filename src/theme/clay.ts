import { alpha } from "@mui/material/styles";

export interface ClayTokens {
  canvas: string;
  backdrop: string;
  surface: string;
  surfaceSoft: string;
  border: string;
  claySm: string;
  clayMd: string;
  clayLg: string;
  clayPressed: string;
  clayPrimaryButton: string;
  clayInput: string;
}

/**
 * Returns light or dark Claymorphism tokens (inflated 3D matte clay surfaces
 * with outer drop shadow + inner top-left highlight + inner bottom-right shading).
 */
export function getClayTokens(
  mode: "light" | "dark",
  primaryColor: string,
  secondaryColor: string,
): ClayTokens {
  if (mode === "dark") {
    return {
      canvas: "#141824",
      backdrop: [
        `radial-gradient(at 15% 15%, ${alpha(primaryColor, 0.16)} 0px, transparent 52%)`,
        `radial-gradient(at 85% 80%, ${alpha(secondaryColor, 0.14)} 0px, transparent 52%)`,
      ].join(", "),
      surface: "#22283A",
      surfaceSoft: "#1B2030",
      border: "rgba(255, 255, 255, 0.08)",
      claySm:
        "0 10px 20px rgba(0, 0, 0, 0.36), inset -4px -4px 8px rgba(0, 0, 0, 0.38), inset 4px 4px 8px rgba(255, 255, 255, 0.09)",
      clayMd:
        "0 18px 36px rgba(0, 0, 0, 0.44), inset -6px -6px 14px rgba(0, 0, 0, 0.42), inset 6px 6px 14px rgba(255, 255, 255, 0.10)",
      clayLg:
        "0 26px 52px rgba(0, 0, 0, 0.54), inset -8px -8px 18px rgba(0, 0, 0, 0.46), inset 8px 8px 18px rgba(255, 255, 255, 0.12)",
      clayPressed:
        "0 4px 10px rgba(0, 0, 0, 0.30), inset 4px 4px 10px rgba(0, 0, 0, 0.44), inset -4px -4px 10px rgba(255, 255, 255, 0.07)",
      clayPrimaryButton: `0 10px 22px ${alpha(primaryColor, 0.34)}, inset -4px -4px 8px rgba(0, 0, 0, 0.28), inset 4px 4px 8px rgba(255, 255, 255, 0.24)`,
      clayInput:
        "inset 4px 4px 10px rgba(0, 0, 0, 0.42), inset -4px -4px 10px rgba(255, 255, 255, 0.06)",
    };
  }

  return {
    canvas: "#EEF2FA",
    backdrop: [
      `radial-gradient(at 14% 14%, ${alpha(primaryColor, 0.10)} 0px, transparent 52%)`,
      `radial-gradient(at 86% 84%, ${alpha(secondaryColor, 0.10)} 0px, transparent 52%)`,
    ].join(", "),
    surface: "#FFFFFF",
    surfaceSoft: "#F5F8FF",
    border: "rgba(255, 255, 255, 0.92)",
    claySm:
      "0 8px 18px rgba(15, 23, 42, 0.09), inset -4px -4px 8px rgba(148, 163, 184, 0.28), inset 4px 4px 8px rgba(255, 255, 255, 0.96)",
    clayMd:
      "0 16px 32px rgba(15, 23, 42, 0.11), inset -6px -6px 14px rgba(148, 163, 184, 0.30), inset 6px 6px 14px rgba(255, 255, 255, 0.96)",
    clayLg:
      "0 24px 48px rgba(15, 23, 42, 0.14), inset -8px -8px 18px rgba(148, 163, 184, 0.34), inset 8px 8px 18px rgba(255, 255, 255, 0.98)",
    clayPressed:
      "0 4px 10px rgba(15, 23, 42, 0.08), inset 4px 4px 10px rgba(148, 163, 184, 0.34), inset -4px -4px 10px rgba(255, 255, 255, 0.88)",
    clayPrimaryButton: `0 10px 22px ${alpha(primaryColor, 0.32)}, inset -4px -4px 8px rgba(0, 0, 0, 0.18), inset 4px 4px 8px rgba(255, 255, 255, 0.38)`,
    clayInput:
      "inset 4px 4px 10px rgba(148, 163, 184, 0.26), inset -4px -4px 10px rgba(255, 255, 255, 0.94)",
  };
}
