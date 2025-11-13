import { FakeGetTerminalRequestsResponse } from "@/api/admin/pos-terminal/get-terminal-requests"
import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

const statusColors = cva("", {
  variants: {
    color: {
      delivered: "text-success-light",
      pending: "text-accent",
      processing: "text-blue",
    },
  },
})

export const terminal_request_columns: ColumnDef<FakeGetTerminalRequestsResponse>[] =
  [
    {
      header: "Request Date",
      accessorFn: (row) => row.requestDate,
    },
    {
      header: "Name On Card",
      accessorFn: (row) => row.nameOnCard,
    },
    {
      header: "Home or Office Address",
      accessorFn: (row) => row.address,
    },
    {
      header: "State",
      accessorFn: (row) => row.state,
    },
    {
      header: "Status",
      cell: ({ row }) => {
        const posTerminal = row.original
        return (
          <span
            className={cn(
              "capitalize",
              statusColors({ color: posTerminal.status })
            )}
          >
            {posTerminal.status}
          </span>
        )
      },
    },
    // {
    //   id: "actions",
    //   cell: ({ row }) => {
    //     const posTerminal = row.original
    //     return <PosTerminalSchemaDropdown posTerminal={posTerminal} />
    //   },
    // },
  ]
