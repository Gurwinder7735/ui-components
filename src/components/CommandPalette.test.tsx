import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CommandPalette, type CommandPaletteItem } from "./CommandPalette";
import { renderWithTheme } from "../test/renderWithTheme";

describe("CommandPalette", () => {
  const buildItems = (): CommandPaletteItem[] => [
    {
      id: "dash",
      label: "Open Dashboard",
      group: "Navigation",
      keywords: ["analytics", "home"],
      onSelect: vi.fn(),
    },
    {
      id: "locked",
      label: "Disabled Action",
      group: "Actions",
      disabled: true,
      onSelect: vi.fn(),
    },
    {
      id: "export",
      label: "Export CSV",
      group: "Actions",
      onSelect: vi.fn(),
    },
  ];

  it("opens on Cmd+K / Ctrl+K, filters items, and executes via keyboard", () => {
    const items = buildItems();
    renderWithTheme(<CommandPalette items={items} />);

    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const searchInput = screen.getByPlaceholderText("Type a command or search...");
    expect(searchInput).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "export" } });
    expect(screen.queryByText("Open Dashboard")).not.toBeInTheDocument();
    expect(screen.getByText("Export CSV")).toBeInTheDocument();

    fireEvent.keyDown(searchInput, { key: "Enter" });
    expect(items[2].onSelect).toHaveBeenCalledTimes(1);
  });

  it("skips disabled items when navigating with ArrowDown", () => {
    const items = buildItems();
    renderWithTheme(<CommandPalette items={items} defaultOpen />);

    const dialogInput = screen.getByPlaceholderText("Type a command or search...");
    fireEvent.keyDown(dialogInput, { key: "ArrowDown" });
    fireEvent.keyDown(dialogInput, { key: "Enter" });

    expect(items[1].onSelect).not.toHaveBeenCalled();
    expect(items[2].onSelect).toHaveBeenCalledTimes(1);
  });
});
