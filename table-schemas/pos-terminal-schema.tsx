import { FakeGetPosTerminalsResponse } from "@/api/admin/pos-terminal/get-pos-terminals"
import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"
import PosTerminalSchemaDropdown from "@/components/dropdown-menus/PosTerminalSchemaDropdown"

const statusColors = cva("", {
  variants: {
    color: {
      unassigned: "text-accent",
      disabled: "text-red",
      assigned: "text-inherit",
    },
  },
})

export const pos_terminal_columns: ColumnDef<FakeGetPosTerminalsResponse>[] = [
  {
    header: "Serial Number",
    accessorFn: (row) => row.serialNumber,
  },
  {
    header: "Terminal ID",
    accessorFn: (row) => row.terminalId,
  },
  {
    header: "Associated Wallet",
    accessorFn: (row) => row.associatedWallet,
  },
  {
    header: "Request Date",
    accessorFn: (row) => "29 Mar, 2023",
  },
  {
    header: "Requested By",
    accessorFn: (row) => "Oluwafemi Fashikun",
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
  {
    id: "actions",
    cell: ({ row }) => {
      const posTerminal = row.original
      return <PosTerminalSchemaDropdown posTerminal={posTerminal} />
    },
  },
]
