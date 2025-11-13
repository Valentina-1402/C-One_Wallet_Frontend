import { GetNubanTransactions } from "@/api/admin/nuban/get-nuban-transactions"
import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"
import { format } from "date-fns"

import { cn } from "@/lib/utils"
import NubanSchemaDropdown from "@/components/dropdown-menus/NubanSchemaDropdown"

const statusColors = cva("", {
  variants: {
    color: {
      permanent: "text-black-alternate",
      temporary: "text-grey-alternate",
    },
  },
})

export const nuban_columns: ColumnDef<GetNubanTransactions>[] = [
  {
    header: "Account Number",
    accessorFn: (row) => row.accountNumber,
  },
  {
    header: "Bank Name",
    accessorFn: (row) => row.bankName,
  },
  {
    header: "Bank Code",
    accessorFn: (row) => row.bankCode,
  },
  {
    header: "Associated Wallet",
    accessorFn: (row) => row.associatedWallet.type,
  },
  {
    header: "Date Created",
    accessorFn: (row) => format(new Date(row.createdAt), "PPP"),
  },
  {
    header: "Status",
    cell: ({ row }) => {
      const nuban = row.original
      return (
        <span
          className={cn("capitalize", statusColors({ color: nuban.status }))}
        >
          {nuban.status}
        </span>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const posTerminal = row.original
      return <NubanSchemaDropdown nuban={posTerminal} />
    },
  },
]
