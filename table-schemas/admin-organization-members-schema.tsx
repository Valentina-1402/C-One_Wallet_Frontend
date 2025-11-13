import { ColumnDef } from "@tanstack/react-table"

import { AdminGetOrganizationMembers } from "@/types/types"
import { formatDate } from "@/lib/utils"
import AdminOrganizationMemberSchemaDropdown from "@/components/dropdown-menus/AdminOrganizationMemberSchemaDropdown"

export const admin_organization_member_columns: ColumnDef<AdminGetOrganizationMembers>[] =
  [
    {
      header: "Users",
      cell: ({ row }) => {
        const member = row.original
        return (
          <span className="capitalize">
            {member.firstName ?? "-"} {member.lastName ?? "-"}
          </span>
        )
      },
    },
    {
      header: "Status",
      cell: ({ row }) => {
        const member = row.original
        return <span className="capitalize">{member.status}</span>
      },
    },
    {
      header: "Role",
      cell: ({ row }) => {
        const member = row.original
        return (
          <span className="capitalize">
            {member.memberRole.replace("_", " ")}
          </span>
        )
      },
    },
    {
      header: "Last Log In",
      cell: ({ row }) => {
        const { user } = row.original
        return user?.lastLogin ? (
          <span>
            {formatDate(new Date(+user.lastLogin).toISOString(), "long")}
          </span>
        ) : (
          "-"
        )
      },
    },
    {
      header: "2FA",
      cell: ({ row }) => {
        const member = row.original
        return (
          <span
            style={{
              color: !member.user?.twoFaEnabled ? "var(--dropdown-border)" : "",
            }}
          >
            {member.user?.twoFaEnabled ? "Enabled" : "Disabled"}
          </span>
        )
      },
    },

    {
      id: "actions",
      cell: ({ row }) => {
        const member = row.original
        return <AdminOrganizationMemberSchemaDropdown member={member} />
      },
    },
  ]
