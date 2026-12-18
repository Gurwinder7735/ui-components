export type ThemeSurfaceStyle =
  | "default"
  | "neumorphic"
  | "glass"
  | "liquid-glass"
  | "clay";

export interface NeumorphicTokens {
  surface: string;
  highlight: string;
  shadow: string;
  border: string;
  raisedSm: string;
  raisedMd: string;
  raisedLg: string;
  inset: string;
  insetSm: string;
}

const lightNeumorphic: NeumorphicTokens = {
  surface: "#E8EEF5",
  highlight: "rgba(255, 255, 255, 0.88)",
  shadow: "rgba(163, 177, 198, 0.60)",
  border: "rgba(255, 255, 255, 0.48)",
  raisedSm:
    "-4px -4px 9px rgba(255, 255, 255, 0.88), 4px 4px 9px rgba(163, 177, 198, 0.54)",
  raisedMd:
    "-7px -7px 16px rgba(255, 255, 255, 0.90), 7px 7px 16px rgba(163, 177, 198, 0.58)",
  raisedLg:
    "-10px -10px 24px rgba(255, 255, 255, 0.92), 10px 10px 24px rgba(163, 177, 198, 0.64)",
  inset:
    "inset -4px -4px 9px rgba(255, 255, 255, 0.86), inset 4px 4px 9px rgba(163, 177, 198, 0.56)",
  insetSm:
    "inset -2px -2px 5px rgba(255, 255, 255, 0.85), inset 2px 2px 5px rgba(163, 177, 198, 0.52)",
};

const darkNeumorphic: NeumorphicTokens = {
  surface: "#1E232D",
  highlight: "rgba(255, 255, 255, 0.06)",
  shadow: "rgba(8, 10, 15, 0.76)",
  border: "rgba(255, 255, 255, 0.05)",
  raisedSm:
    "-4px -4px 9px rgba(255, 255, 255, 0.05), 4px 4px 9px rgba(8, 10, 15, 0.68)",
  raisedMd:
    "-7px -7px 16px rgba(255, 255, 255, 0.055), 7px 7px 16px rgba(8, 10, 15, 0.74)",
  raisedLg:
    "-10px -10px 24px rgba(255, 255, 255, 0.06), 10px 10px 24px rgba(8, 10, 15, 0.82)",
  inset:
    "inset -4px -4px 9px rgba(255, 255, 255, 0.045), inset 4px 4px 9px rgba(8, 10, 15, 0.74)",
  insetSm:
    "inset -2px -2px 5px rgba(255, 255, 255, 0.045), inset 2px 2px 5px rgba(8, 10, 15, 0.68)",
};

/**
 * Returns light or dark Soft UI / Neumorphic surface and dual-shadow tokens.
 */
export function getNeumorphicTokens(mode: "light" | "dark"): NeumorphicTokens {
  return mode === "dark" ? darkNeumorphic : lightNeumorphic;
}
