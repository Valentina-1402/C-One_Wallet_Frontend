import { ColumnDef } from "@tanstack/react-table"

import { GetAdminUsersResponse } from "@/types/types"
import { removeUnderscore } from "@/lib/utils"
import AdminUsersSchemaDropdown from "@/components/dropdown-menus/AdminUsersSchemaDropdown"

export const admin_users_columns: ColumnDef<GetAdminUsersResponse>[] = [
  {
    header: "User Name",
    accessorFn: (row) => `${row?.firstName} ${row?.lastName}`,
  },
  {
    header: "Email",
    accessorFn: (row) => row?.emailAddress ?? "-",
  },
  {
    header: "Status",
    accessorFn: (row) => (row.isActive ? "Active" : "Inactive"),
  },
  {
    header: "Role",
    cell: ({ row }) => {
      const user = row.original

      return <span className="capitalize">{removeUnderscore(user?.type)}</span>
    },
  },
  {
    header: "2FA",
    accessorFn: (row) => (row.twoFaEnabled ? "Enabled" : "Disabled"),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const user = row.original

      return <AdminUsersSchemaDropdown user={user} />
    },
  },
]
