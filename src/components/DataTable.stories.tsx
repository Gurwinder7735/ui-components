import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";
import { DataTable, type DataTableColumn } from "./DataTable";
import { useToast } from "./ToastProvider";

interface UserRow extends Record<string, unknown> {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Invited" | "Suspended";
  projects: number;
}

const sampleUsers: UserRow[] = [
  { id: "1", name: "Alex Morgan", email: "alex@acme.io", role: "Admin", status: "Active", projects: 12 },
  { id: "2", name: "Sam Patel", email: "sam@acme.io", role: "Editor", status: "Active", projects: 7 },
  { id: "3", name: "Taylor Chen", email: "taylor@acme.io", role: "Viewer", status: "Invited", projects: 3 },
  { id: "4", name: "Jordan Lee", email: "jordan@acme.io", role: "Editor", status: "Suspended", projects: 5 },
  { id: "5", name: "Casey Kim", email: "casey@acme.io", role: "Admin", status: "Active", projects: 19 },
  { id: "6", name: "Riley Brooks", email: "riley@acme.io", role: "Viewer", status: "Active", projects: 2 },
];

const columns: DataTableColumn<UserRow>[] = [
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "role", label: "Role", sortable: true },
  {
    key: "status",
    label: "Status",
    sortable: true,
    render: (value) => {
      const status = value as UserRow["status"];
      const tone =
        status === "Active"
          ? "success"
          : status === "Invited"
            ? "info"
            : "error";
      return <Badge label={status} tone={tone} />;
    },
  },
  { key: "projects", label: "Projects", align: "right", sortable: true },
];

function UsersTableDemo(props: {
  loading?: boolean;
  loadingOverlay?: boolean;
  error?: string | null;
  empty?: boolean;
  searchable?: boolean;
  exportable?: boolean;
  selectable?: boolean;
  columnToggle?: boolean;
  densityToggle?: boolean;
  striped?: boolean;
  pageSize?: number;
}) {
  const toast = useToast();

  return (
    <DataTable<UserRow>
      title="Team Members"
      columns={columns}
      rows={props.empty ? [] : sampleUsers}
      rowKey="id"
      searchable={props.searchable ?? true}
      exportable={props.exportable ?? true}
      exportFileName="team-members"
      selectable={props.selectable ?? true}
      columnToggle={props.columnToggle ?? true}
      densityToggle={props.densityToggle ?? true}
      striped={props.striped ?? true}
      loading={props.loading ?? false}
      loadingOverlay={props.loadingOverlay ?? false}
      loadingText="Refreshing team directory..."
      error={props.error ?? null}
      errorDetails={
        props.error
          ? "HttpError 503: Upstream database replica timed out after 3000ms"
          : undefined
      }
      onRetry={() => toast.info("Retrying table fetch...")}
      emptyState={{
        icon: "users",
        title: "No team members added yet",
        description:
          "Invite curators and catalog managers to collaborate on your boutique store.",
        actionLabel: "+ Invite Member",
        onAction: () => toast.success("Opened invite modal."),
        secondaryActionLabel: "Import CSV",
        onSecondaryAction: () => toast.info("Opened CSV importer."),
      }}
      pageSize={props.pageSize ?? 5}
      pageSizeOptions={[5, 10, 25]}
      bulkActions={[
        {
          label: "Activate Selected",
          tone: "primary",
          onClick: (rows) => toast.success(`Activated ${rows.length} users.`),
        },
        {
          label: "Remove",
          tone: "danger",
          onClick: (rows) => toast.error(`Removed ${rows.length} users.`),
        },
      ]}
      rowActions={(row) => [
        {
          label: "View Profile",
          onClick: () => toast.info(`Opened ${row.name}`),
        },
        {
          label: "Suspend User",
          tone: "danger",
          onClick: () => toast.warning(`Suspended ${row.name}`),
        },
      ]}
    />
  );
}

const meta = {
  title: "Data Display/DataTable",
  component: UsersTableDemo,
  tags: ["autodocs"],
  args: {
    searchable: true,
    exportable: true,
    selectable: true,
    columnToggle: true,
    densityToggle: true,
    striped: true,
    loading: false,
    loadingOverlay: false,
    empty: false,
    pageSize: 5,
  },
} satisfies Meta<typeof UsersTableDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Advanced: Story = {};

export const EmptyWithAddButton: Story = {
  args: {
    empty: true,
  },
};

export const TechnicalErrorState: Story = {
  args: {
    error: "Failed to fetch team records from the API.",
  },
};

export const WithLoadingOverlay: Story = {
  args: {
    loadingOverlay: true,
  },
};

export const LoadingSkeleton: Story = {
  args: {
    loading: true,
  },
};
