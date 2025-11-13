import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"

import { GetCardsInterface } from "@/types/types"
import { extractLetters } from "@/lib/utils"
import DebitCardSchemaDropdown from "@/components/dropdown-menus/DebitCardSchemaDropdown"
import { Icons } from "@/components/icons"
import { Dot } from "@/components/utility/MaskedDots"

const statusColors = cva("", {
  variants: {
    color: {
      UNLINKED_CARD_STATUS: "text-accent",
      BLOCKED_CARD_STATUS: "text-primary",
      CANCELLED_CARD_STATUS: "text-red",
      ACTIVE_CARD_STATUS: "text-black-alternate",
    },
  },
})

const cardStatus = {
  UNLINKED_CARD_STATUS: "Unassigned",
  BLOCKED_CARD_STATUS: "Frozen",
  ACTIVE_CARD_STATUS: "Active",
  CANCELLED_CARD_STATUS: "Blocked",
}

export const debit_card_columns: ColumnDef<GetCardsInterface>[] = [
  {
    accessorKey: "pan",
    header: "Debit Card Bin Number",
    cell: ({ row }) => {
      const card = row.original
      const { first4Letters, last6Letters } = extractLetters(card.pan)
      return (
        <div className="flex items-center gap-3">
          <Icons.creditCard className="h-4 w-4 text-orange-alternate" />
          <div className="flex items-center gap-2">
            <span>{first4Letters}</span>
            <Dot length={4} />
            <span>{last6Letters}</span>
          </div>
        </div>
      )
    },
  },
  {
    header: "Associated Wallet",
    accessorFn: (row) => "-",
  },
  {
    header: "Request Date",
    accessorFn: (row) => "-",
  },
  {
    header: "Requested By",
    accessorFn: (row) => "-",
  },
  {
    header: "Status",
    cell: ({ row }) => {
      const card = row.original
      return (
        <span className={statusColors({ color: card.status })}>
          {cardStatus[card.status]}
        </span>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const card = row.original
      return <DebitCardSchemaDropdown card={card} />
    },
  },
]
