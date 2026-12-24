import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MultiSelect } from "./MultiSelect";
import { Select } from "./Select";
import { renderWithTheme } from "../test/renderWithTheme";

const frameworkOptions = [
  { label: "Next.js", value: "nextjs" },
  { label: "Vite + React", value: "vite" },
  { label: "Remix", value: "remix" },
];

describe("Select & MultiSelect label behavior", () => {
  it("shrinks the InputLabel on Select when placeholder is provided so label and placeholder do not overlap", () => {
    const { container } = renderWithTheme(
      <Select
        label="Framework"
        placeholder="Choose a framework"
        options={frameworkOptions}
      />,
    );

    const labelEl = container.querySelector("label");
    expect(labelEl).toHaveAttribute("data-shrink", "true");
    expect(labelEl).toHaveClass("MuiInputLabel-shrink");
    expect(screen.getByText("Choose a framework")).toBeInTheDocument();
  });

  it("keeps InputLabel unshrunk when Select is empty and has no placeholder, then shrinks on selection", () => {
    const onChange = vi.fn();
    const { container } = renderWithTheme(
      <Select
        label="Framework"
        options={frameworkOptions}
        onChange={onChange}
      />,
    );

    const labelEl = container.querySelector("label");
    expect(labelEl).toHaveAttribute("data-shrink", "false");

    fireEvent.mouseDown(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: "Vite + React" }));

    expect(onChange).toHaveBeenCalledWith("vite");
    expect(labelEl).toHaveAttribute("data-shrink", "true");
  });

  it("shrinks the InputLabel on MultiSelect when empty with placeholder", () => {
    const { container } = renderWithTheme(
      <MultiSelect
        label="Permissions"
        placeholder="Choose permissions"
        options={[
          { label: "Read", value: "read" },
          { label: "Write", value: "write" },
        ]}
      />,
    );

    const labelEl = container.querySelector("label");
    expect(labelEl).toHaveAttribute("data-shrink", "true");
    expect(labelEl).toHaveClass("MuiInputLabel-shrink");
    expect(screen.getByText("Choose permissions")).toBeInTheDocument();
  });
});
