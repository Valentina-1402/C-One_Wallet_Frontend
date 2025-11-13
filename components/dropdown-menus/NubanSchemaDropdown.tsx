import { useRouter } from "next/router"
import { GetNubanTransactions } from "@/api/admin/nuban/get-nuban-transactions"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"

import { Button } from "../ui/button"

interface NubanSchemaDropdownProps {
  nuban: GetNubanTransactions
}

export default function NubanSchemaDropdown({
  nuban,
}: NubanSchemaDropdownProps) {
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
            onClick={() => router.push(`/admin/pos-terminals/${nuban.id}`)}
          >
            View NUBAN Information
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg hover:bg-accent-foreground">
            <Icons.transactions className="mr-3 h-4 w-4 text-accent hover:text-blue" />{" "}
            View Transactions
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="rounded-lg text-red-foreground hover:bg-secondary-lighter">
            Delete NUBAN
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
