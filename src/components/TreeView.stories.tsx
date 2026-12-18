import type { Meta, StoryObj } from "@storybook/react-vite";
import { Grid } from "./Grid";
import { TreeView, type TreeViewNode } from "./TreeView";

const orgNodes: TreeViewNode[] = [
  {
    id: "eng",
    label: "Engineering",
    children: [
      { id: "fe", label: "Frontend Platform" },
      { id: "be", label: "Core API" },
      { id: "infra", label: "Cloud Infrastructure", disabled: true },
    ],
  },
  {
    id: "ops",
    label: "Operations",
    children: [
      { id: "plant-a", label: "Plant A Shift Leads" },
      { id: "qa", label: "Quality Assurance" },
    ],
  },
  {
    id: "design",
    label: "Product Design",
  },
];

const meta = {
  title: "Data Display/TreeView",
  component: TreeView,
  tags: ["autodocs"],
  args: {
    title: "Organization Structure",
    subtitle: "Expandable departments and teams powered by MUI X Tree View",
    items: orgNodes,
    defaultExpandedItems: ["eng", "ops"],
    multiSelect: false,
    checkboxSelection: false,
    framed: true,
  },
} satisfies Meta<typeof TreeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const MultiSelectWithCheckboxes: Story = {
  render: () => (
    <Grid columns={2} gap="md">
      <TreeView
        title="Permissions & Scopes"
        items={orgNodes}
        defaultExpandedItems={["eng"]}
        multiSelect
        checkboxSelection
      />
      <TreeView
        title="File Explorer"
        defaultExpandedItems={["src", "components"]}
        items={[
          {
            id: "src",
            label: "src",
            children: [
              {
                id: "components",
                label: "components",
                children: [
                  { id: "button", label: "Button.tsx" },
                  { id: "datatable", label: "DataTable.tsx" },
                  { id: "charts", label: "BarChart.tsx" },
                ],
              },
              { id: "theme", label: "theme/createAppTheme.ts" },
            ],
          },
        ]}
      />
    </Grid>
  ),
};
