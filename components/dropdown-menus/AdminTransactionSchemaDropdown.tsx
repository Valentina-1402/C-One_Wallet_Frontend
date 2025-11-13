import { useState } from "react"
import { useRouter } from "next/router"
import { useDownloadTransactionReceipt } from "@/api/transactions/download-transaction-receipt"

import { AdminWalletTransaction } from "@/types/types"
import { Dialog } from "@/components/ui/dialog"
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import Spinner from "@/components/Spinner"
import { Icons } from "@/components/icons"
import ConfirmReversal from "@/components/modals/ConfirmReversal"
import UpdateTransactionStatus from "@/components/modals/UpdateTransactionStatus"
import { SchemaDropdownMenu } from "@/components/utility/SchemaDropdownMenu"

interface PropTypes {
  transaction: AdminWalletTransaction
}

export default function AdminTransactionSchemaDropdown({
  transaction,
}: PropTypes) {
  const router = useRouter()
  const { downloadReceipt, pdfRef, isLoading } = useDownloadTransactionReceipt(
    transaction?.id
  )
  const [isUpdateStatusOpen, setIsUpdateStatusOpen] = useState(false)
  const [isConfirmReversalOpen, setIsConfirmReversalOpen] = useState(false)
  return (
    <>
      <SchemaDropdownMenu modal={false}>
        <DropdownMenuItem
          onClick={() => router.push(`/admin/transactions/${transaction.id}`)}
        >
          View transaction details
        </DropdownMenuItem>
        <DropdownMenuSeparator className="hidden" />
        <DropdownMenuItem
          onClick={() => setIsUpdateStatusOpen(true)}
          className="hidden"
        >
          <Icons.timer className="mr-3 h-4 w-4 text-grey-alternate" /> Update
          Status
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setIsConfirmReversalOpen(true)}
          className="hidden"
        >
          <Icons.rotateLeft className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
          Initiate Reversal
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={downloadReceipt}>
          <Icons.download className="mr-3 h-4 w-4 text-grey-alternate" />{" "}
          Download Receipt
        </DropdownMenuItem>
      </SchemaDropdownMenu>
      <Dialog open={isUpdateStatusOpen} onOpenChange={setIsUpdateStatusOpen}>
        <UpdateTransactionStatus
          close={() => setIsUpdateStatusOpen(false)}
          transaction={transaction}
        />
      </Dialog>
      <Dialog
        open={isConfirmReversalOpen}
        onOpenChange={setIsConfirmReversalOpen}
      >
        <ConfirmReversal
          close={() => setIsConfirmReversalOpen(false)}
          transaction={transaction}
        />
      </Dialog>
      <a ref={pdfRef} style={{ display: "none" }} />
      {isLoading && <Spinner text="Preparing receipt..." />}
    </>
  )
}
