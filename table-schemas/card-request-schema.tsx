import { ColumnDef } from "@tanstack/react-table"
import { cva } from "class-variance-authority"

import { GetCardRequestsInterface, GetCardsInterface } from "@/types/types"
import { cn } from "@/lib/utils"
import CardRequestSchemaDropdown from "@/components/dropdown-menus/CardRequestSchemaDropdown"
import DebitCardSchemaDropdown from "@/components/dropdown-menus/DebitCardSchemaDropdown"
import { Icons } from "@/components/icons"
import { Dot, MaskedDots } from "@/components/utility/MaskedDots"

function extractLetters(cardNumber: string) {
  const first4Letters = cardNumber.slice(0, 4)
  const last6Letters = cardNumber.slice(-6)

  return {
    first4Letters,
    last6Letters,
  }
}

const statusColors = cva("", {
  variants: {
    color: {
      pending: "text-accent",
      paid: "text-success-dark",
    },
  },
})

export const card_request_columns: ColumnDef<GetCardRequestsInterface>[] = [
  {
    header: "Request Date",
    accessorFn: (row) => "-",
  },
  {
    header: "Requested By",
    accessorFn: (row) => "-",
  },
  {
    header: "Home or Office Address",
    accessorFn: (row) => (row.delivery ? row.delivery?.address : "-"),
  },
  {
    header: "State",
    accessorFn: (row) => (row.delivery ? row.delivery?.state : "-"),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const cardRequest = row.original
      return (
        <span
          className={cn(
            "capitalize",
            statusColors({ color: cardRequest.status })
          )}
        >
          {cardRequest.status}
        </span>
      )
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const cardRequest = row.original
      return <CardRequestSchemaDropdown cardRequest={cardRequest} />
    },
  },
]
