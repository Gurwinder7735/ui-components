import { keyframes } from "@emotion/react";
import type { SxProps, Theme } from "@mui/material/styles";

const marchingAnts = keyframes`
  0% {
    background-position: 0 0, 0 100%, 0 0, 100% 0;
  }
  100% {
    background-position: 20px 0, -20px 100%, 0 -20px, 100% 20px;
  }
`;

/**
 * Scoped Emotion/MUI sx equivalent of `react-image-crop/dist/ReactCrop.css`
 * so consuming apps need zero extra CSS file imports.
 */
export const reactCropContainerSx: SxProps<Theme> = (theme) => ({
  "--rc-drag-handle-size": "12px",
  "--rc-drag-handle-mobile-size": "22px",
  "--rc-drag-handle-bg-colour": "rgba(15, 23, 42, 0.55)",
  "--rc-drag-bar-size": "6px",
  "--rc-border-color": "rgba(255, 255, 255, 0.85)",
  "--rc-focus-color": theme.palette.primary.main,
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  maxHeight: "55vh",
  overflow: "hidden",
  borderRadius: 2,
  bgcolor: "rgba(0, 0, 0, 0.82)",
  p: 1,
  "& .ReactCrop": {
    position: "relative",
    display: "inline-block",
    cursor: "crosshair",
    maxWidth: "100%",
    maxHeight: "52vh",
  },
  "& .ReactCrop *, & .ReactCrop :before, & .ReactCrop :after": {
    boxSizing: "border-box",
  },
  "& .ReactCrop--disabled, & .ReactCrop--locked": {
    cursor: "inherit",
  },
  "& .ReactCrop__child-wrapper": {
    maxHeight: "inherit",
    overflow: "hidden",
  },
  "& .ReactCrop__child-wrapper > img": {
    display: "block",
    maxWidth: "100%",
    maxHeight: "52vh",
    objectFit: "contain",
  },
  "& .ReactCrop:not(.ReactCrop--disabled) .ReactCrop__child-wrapper > img, & .ReactCrop:not(.ReactCrop--disabled) .ReactCrop__crop-selection": {
    touchAction: "none",
  },
  "& .ReactCrop__crop-mask": {
    position: "absolute",
    inset: 0,
    width: "calc(100% + 0.5px)",
    height: "calc(100% + 0.5px)",
    pointerEvents: "none",
  },
  "& .ReactCrop__crop-selection": {
    position: "absolute",
    top: 0,
    left: 0,
    transform: "translate(0, 0)",
    cursor: "move",
    color: "#fff",
    backgroundImage:
      "linear-gradient(90deg, #fff 50%, #444 50%), linear-gradient(90deg, #fff 50%, #444 50%), linear-gradient(#fff 50%, #444 50%), linear-gradient(#fff 50%, #444 50%)",
    backgroundPosition: "0 0, 0 100%, 0 0, 100% 0",
    backgroundRepeat: "repeat-x, repeat-x, repeat-y, repeat-y",
    backgroundSize: "10px 1px, 10px 1px, 1px 10px, 1px 10px",
    animation: `1s linear infinite ${marchingAnts}`,
  },
  "& .ReactCrop--disabled .ReactCrop__crop-selection": {
    cursor: "inherit",
  },
  "& .ReactCrop--circular-crop .ReactCrop__crop-selection": {
    borderRadius: "50%",
  },
  "& .ReactCrop--circular-crop .ReactCrop__crop-selection:after": {
    content: '""',
    position: "absolute",
    inset: "-1px",
    border: "1px solid var(--rc-border-color)",
    opacity: 0.35,
    pointerEvents: "none",
  },
  "& .ReactCrop__crop-selection:focus": {
    outline: "2px solid var(--rc-focus-color)",
    outlineOffset: "-1px",
  },
  "& .ReactCrop--invisible-crop .ReactCrop__crop-mask, & .ReactCrop--invisible-crop .ReactCrop__crop-selection": {
    display: "none",
  },
  "& .ReactCrop__rule-of-thirds-vt:before, & .ReactCrop__rule-of-thirds-vt:after, & .ReactCrop__rule-of-thirds-hz:before, & .ReactCrop__rule-of-thirds-hz:after": {
    content: '""',
    display: "block",
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.4)",
  },
  "& .ReactCrop__rule-of-thirds-vt:before, & .ReactCrop__rule-of-thirds-vt:after": {
    width: "1px",
    height: "100%",
  },
  "& .ReactCrop__rule-of-thirds-vt:before": { left: "33.3333%" },
  "& .ReactCrop__rule-of-thirds-vt:after": { left: "66.6667%" },
  "& .ReactCrop__rule-of-thirds-hz:before, & .ReactCrop__rule-of-thirds-hz:after": {
    width: "100%",
    height: "1px",
  },
  "& .ReactCrop__rule-of-thirds-hz:before": { top: "33.3333%" },
  "& .ReactCrop__rule-of-thirds-hz:after": { top: "66.6667%" },
  "& .ReactCrop__drag-handle": {
    position: "absolute",
    width: "var(--rc-drag-handle-size)",
    height: "var(--rc-drag-handle-size)",
    backgroundColor: "var(--rc-drag-handle-bg-colour)",
    border: "1.5px solid var(--rc-border-color)",
    borderRadius: "2px",
  },
  "& .ReactCrop__drag-handle:focus": {
    background: "var(--rc-focus-color)",
  },
  "& .ReactCrop .ord-nw": { cursor: "nw-resize", top: 0, left: 0, transform: "translate(-50%, -50%)" },
  "& .ReactCrop .ord-n": { cursor: "n-resize", top: 0, left: "50%", transform: "translate(-50%, -50%)" },
  "& .ReactCrop .ord-ne": { cursor: "ne-resize", top: 0, right: 0, transform: "translate(50%, -50%)" },
  "& .ReactCrop .ord-e": { cursor: "e-resize", top: "50%", right: 0, transform: "translate(50%, -50%)" },
  "& .ReactCrop .ord-se": { cursor: "se-resize", bottom: 0, right: 0, transform: "translate(50%, 50%)" },
  "& .ReactCrop .ord-s": { cursor: "s-resize", bottom: 0, left: "50%", transform: "translate(-50%, 50%)" },
  "& .ReactCrop .ord-sw": { cursor: "sw-resize", bottom: 0, left: 0, transform: "translate(-50%, 50%)" },
  "& .ReactCrop .ord-w": { cursor: "w-resize", top: "50%", left: 0, transform: "translate(-50%, -50%)" },
  "& .ReactCrop__drag-bar": { position: "absolute" },
  "& .ReactCrop__drag-bar.ord-n": { width: "100%", height: "var(--rc-drag-bar-size)", top: 0, left: 0, transform: "translateY(-50%)" },
  "& .ReactCrop__drag-bar.ord-e": { width: "var(--rc-drag-bar-size)", height: "100%", top: 0, right: 0, transform: "translate(50%)" },
  "& .ReactCrop__drag-bar.ord-s": { width: "100%", height: "var(--rc-drag-bar-size)", bottom: 0, left: 0, transform: "translateY(50%)" },
  "& .ReactCrop__drag-bar.ord-w": { width: "var(--rc-drag-bar-size)", height: "100%", top: 0, left: 0, transform: "translate(-50%)" },
  "& .ReactCrop--new-crop .ReactCrop__drag-bar, & .ReactCrop--new-crop .ReactCrop__drag-handle, & .ReactCrop--fixed-aspect .ReactCrop__drag-bar, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-n, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-e, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-s, & .ReactCrop--fixed-aspect .ReactCrop__drag-handle.ord-w": {
    display: "none",
  },
  "@media (pointer: coarse)": {
    "& .ReactCrop .ord-n, & .ReactCrop .ord-e, & .ReactCrop .ord-s, & .ReactCrop .ord-w": {
      display: "none",
    },
    "& .ReactCrop__drag-handle": {
      width: "var(--rc-drag-handle-mobile-size)",
      height: "var(--rc-drag-handle-mobile-size)",
    },
  },
});
