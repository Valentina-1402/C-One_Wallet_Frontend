import { GetWalletActivityLog } from "@/api/wallet-activity/get-wallet-activity-log"
import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"

import { convertCurrency, formatAmount, removeUnderscore } from "@/lib/utils"

export const wallet_activity_log_columns: ColumnDef<GetWalletActivityLog>[] = [
  {
    accessorKey: "activityDate",
    header: "Activity Date",
    accessorFn: (row) => format(new Date(+row.activityDate), "PPP"),
  },
  {
    accessorKey: "activityName",
    header: "Activity Name",
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <span className="capitalize">
          {removeUnderscore(transaction?.activityName)}
        </span>
      )
    },
  },
  {
    accessorKey: "type",
    header: "Activity Type",
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <span className="capitalize">
          {removeUnderscore(transaction?.type)}
        </span>
      )
    },
  },
  {
    accessorKey: "amount",
    header: "Amount",
    cell: ({ row }) => {
      const transaction = row.original
      return (
        <span className="uppercase">
          {transaction?.amount ? convertCurrency(transaction?.amount) : "-"}
        </span>
      )
    },
  },
  {
    accessorKey: "crdr",
    header: "Transaction Type",
    cell: ({ row }) => {
      const transaction = row.original
      return <span className="uppercase">{transaction?.crdr ?? "-"}</span>
    },
  },
  {
    accessorKey: "internalAccountId",
    header: "Internal Account Id",
    cell: ({ row }) => {
      const transaction = row.original
      return <span>{transaction?.internalAccountId ?? "-"}</span>
    },
  },
]
