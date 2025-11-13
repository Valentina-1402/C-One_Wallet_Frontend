import { useState } from "react"
import { useRouter } from "next/router"
import { GetAdminWalletTransactionsResponse } from "@/api/admin/wallet/get-wallet-transactions"

import { Transaction } from "@/types/types"
import { Dialog } from "@/components/ui/dialog"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Icons } from "@/components/icons"
import RaiseIssue from "@/components/modals/RaiseIssue"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface PropTypes {
  transaction: Transaction & GetAdminWalletTransactionsResponse
  kind?: "admin" | "user"
}

export default function TransactionSchemaDropdown({
  transaction,
  kind = "user",
}: PropTypes) {
  const router = useRouter()
  const { id } = router.query
  const [isRaiseIssueOpen, setIsRaiseIssueOpen] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() =>
            router.push(
              kind === "admin"
                ? `/admin/wallets/${id}/transactions/${transaction.id}`
                : `/dashboard/transactions/${transaction.id}`
            )
          }
        >
          View Details
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => setIsRaiseIssueOpen(true)}>
          <Icons.messageQuestion className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
          Raise an Issue
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isRaiseIssueOpen} onOpenChange={setIsRaiseIssueOpen}>
        <RaiseIssue
          close={() => setIsRaiseIssueOpen(false)}
          transaction={transaction}
        />
      </Dialog>
    </>
  )
}
