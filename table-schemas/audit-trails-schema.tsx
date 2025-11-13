import { ColumnDef } from "@tanstack/react-table"

import { AuditTrail } from "@/types/types"
import { formatDate } from "@/lib/utils"

export const audit_columns: ColumnDef<AuditTrail>[] = [
  {
    header: "Date & Time",
    cell: ({ row }) => {
      const { timestamp } = row.original
      const date = timestamp ? new Date(timestamp) : new Date()
      return <span> {formatDate(date?.toISOString(), "long")}</span>
    },
  },
  {
    header: "Member",
    cell: ({ row }) => {
      const { user } = row.original
      const name =
        user?.firstName && user?.lastName
          ? `${user?.firstName} ${user?.lastName}`
          : "-"
      return <span>{name}</span>
    },
  },
  {
    accessorKey: "action",
    header: "Action/Event",
    accessorFn: (row) => row.action,
  },
]
