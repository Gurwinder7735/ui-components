import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement } from "react";
import { ThemeProvider } from "../theme";

export function renderWithTheme(ui: ReactElement, options?: RenderOptions) {
  return render(<ThemeProvider themeName="ocean">{ui}</ThemeProvider>, options);
}
