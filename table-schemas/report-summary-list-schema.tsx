import { ReportSummary } from "@/api/wallet-activity/get-summary-list"
import { ColumnDef } from "@tanstack/react-table"
import { format } from "date-fns"

import { convertCurrency } from "@/lib/utils"

export const report_summary_list_columns: ColumnDef<ReportSummary>[] = [
  {
    accessorKey: "reportDate",
    header: "Report Date",
    accessorFn: (row) => format(new Date(row.reportDate), "PPP"),
  },
  {
    accessorKey: "totalCredits",
    header: "Total Credits",
    cell: ({ row }) => {
      const summary = row.original
      return (
        <span className="capitalize">
          {convertCurrency(summary?.totalCredits)}
        </span>
      )
    },
  },
  {
    accessorKey: "totalDebits",
    header: "Total Debits",
    cell: ({ row }) => {
      const summary = row.original
      return (
        <span className="capitalize">{convertCurrency(summary?.totalDebits)}</span>
      )
    },
  },
  {
    accessorKey: "closingBalance",
    header: "Current Balance",
    cell: ({ row }) => {
      const summary = row.original
      return <span>{convertCurrency(summary?.closingBalance)}</span>
    },
  },
]
