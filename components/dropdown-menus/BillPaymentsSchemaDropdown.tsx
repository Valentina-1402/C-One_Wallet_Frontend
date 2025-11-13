import { useRouter } from "next/router"
import { GetBillPayments } from "@/api/admin/bill-payment/get-bill-payments"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

import { Button } from "../ui/button"

interface PropTypes {
  billPayments: GetBillPayments
}

export default function BillPaymemtsSchemaDropdown({
  billPayments,
}: PropTypes) {
  const router = useRouter()
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            className="h-8 w-8 rounded-sm border-grey-dropdown p-0"
          >
            <span className="sr-only">Open menu</span>
            <Icons.moreHorizontal className="h-4 w-4 text-primary-alternate" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            className="rounded-lg hover:bg-accent-foreground"
            onClick={() =>
              router.push(`/admin/bill-payments/${billPayments.id}`)
            }
          >
            View bill payment details
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
            <Icons.timer className="mr-3 h-4 w-4 text-grey-alternate" /> Update
            Status
          </DropdownMenuItem>
          <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
            <Icons.rotateLeft className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
            Initiate Reversal
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
            <Icons.download className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
            Download Receipt
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
