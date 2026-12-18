import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TreeView, type TreeViewNode } from "./TreeView";
import { renderWithTheme } from "../test/renderWithTheme";

const treeItems: TreeViewNode[] = [
  {
    id: "eng",
    label: "Engineering",
    children: [
      { id: "fe", label: "Frontend" },
      { id: "be", label: "Backend" },
    ],
  },
  { id: "design", label: "Design" },
];

describe("TreeView", () => {
  it("renders tree nodes, expands branches, and emits selection", () => {
    const onSelectedItemsChange = vi.fn();
    renderWithTheme(
      <TreeView
        title="Departments"
        items={treeItems}
        defaultExpandedItems={["eng"]}
        onSelectedItemsChange={onSelectedItemsChange}
      />,
    );

    expect(screen.getByText("Engineering")).toBeInTheDocument();
    expect(screen.getByText("Frontend")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Frontend"));
    expect(onSelectedItemsChange).toHaveBeenCalledWith("fe");
  });

  it("supports multiSelect with checkboxes", () => {
    const onSelectedItemsChange = vi.fn();
    const { container } = renderWithTheme(
      <TreeView
        items={treeItems}
        defaultExpandedItems={["eng"]}
        multiSelect
        checkboxSelection
        onSelectedItemsChange={onSelectedItemsChange}
      />,
    );

    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes.length).toBe(4);

    // Click Frontend (index 1) and Design (index 3)
    fireEvent.click(checkboxes[1]);
    fireEvent.click(checkboxes[3]);

    expect(onSelectedItemsChange).toHaveBeenLastCalledWith(
      expect.arrayContaining(["fe", "design"]),
    );
  });
});
