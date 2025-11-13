import { useState } from "react"
import { Dialog } from "@radix-ui/react-dialog"

import { AdminWalletTransaction, Transaction } from "@/types/types"
import { badgeColorMapper, getCustomerName } from "@/lib/utils"

import { Typography } from "../Typography"
import { Icons } from "../icons"
import ConfirmReversal from "../modals/ConfirmReversal"
import RaiseIssue from "../modals/RaiseIssue"
import UpdateTransactionStatus from "../modals/UpdateTransactionStatus"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card"
import { Separator } from "../ui/separator"
import ComingSoonTooltip from "../utility/ComingSoonTooltip"
import { Badge } from "../ui/badge"

interface TransactionCustomerPropTypes {
  transaction: Transaction & AdminWalletTransaction
  kind?: "admin" | "user"
}

const TransactionCustomer = ({
  transaction,
  kind = "user",
}: TransactionCustomerPropTypes) => {
  const [isRaiseIssueOpen, setIsRaiseIssueOpen] = useState(false)
  const [isUpdateStatusOpen, setIsUpdateStatusOpen] = useState(false)
  const [isConfirmReversalOpen, setIsConfirmReversalOpen] = useState(false)

  return (
    <Card className="px-6">
      <div className="flex items-center justify-between">
        <CardHeader className="px-0 pb-0">
          <CardTitle className="mb-2 text-base font-medium text-grey-alternate">
            Customer Name
          </CardTitle>
          <Typography className="text-[18px] capitalize">
            {getCustomerName(transaction)}
          </Typography>
        </CardHeader>
        <div className="flex items-center gap-3">
          <Badge variant={badgeColorMapper(transaction?.status)}>{transaction?.status}</Badge>
        </div>
      </div>

      <Separator className="my-8" />
      <CardContent className="px-0 pb-0">
        <CardTitle className="mb-2 text-base font-medium text-grey-alternate">
          Associated Wallet
        </CardTitle>
        <Typography className="text-[18px] underline">
          Savings Wallet
        </Typography>
      </CardContent>
      <Separator className="mb-7 mt-8" />
      <CardFooter className="px-0">
        <div className="flex h-5 items-center justify-between space-x-4 text-sm">
          {kind === "admin" ? (
            <ComingSoonTooltip>
              <div className="flex cursor-not-allowed items-center">
                <Icons.rotateLeft className="mr-3 h-4 w-4 text-grey-alternate" />
                <Typography className="text-sm ">Initiate Reversal</Typography>
              </div>
            </ComingSoonTooltip>
          ) : (
            <ComingSoonTooltip>
              <div className="flex cursor-not-allowed items-center">
                <Icons.rotateLeft className="mr-3 h-4 w-4 text-grey-alternate" />
                <Typography className="text-sm ">Activate Callback</Typography>
              </div>
            </ComingSoonTooltip>
          )}
          <Separator orientation="vertical" />
          {kind === "admin" ? (
            <ComingSoonTooltip>
              <div className="flex cursor-not-allowed items-center">
                <Icons.timer className="mr-3 h-4 w-4 text-grey-alternate" />
                <Typography className="text-sm ">Update status</Typography>
              </div>
            </ComingSoonTooltip>
          ) : (
            <ComingSoonTooltip>
              <div className="flex cursor-not-allowed items-center">
                <Icons.messageQuestion className="mr-3 h-4 w-4 text-grey-alternate" />
                <Typography className="text-sm ">Raise an Issue</Typography>
              </div>
            </ComingSoonTooltip>
          )}
        </div>
      </CardFooter>
      <Dialog open={isRaiseIssueOpen} onOpenChange={setIsRaiseIssueOpen}>
        <RaiseIssue
          close={() => setIsRaiseIssueOpen(false)}
          transaction={transaction}
        />
      </Dialog>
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
    </Card>
  )
}

export default TransactionCustomer
