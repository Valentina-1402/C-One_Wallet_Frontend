import { useState } from "react"
import { useRouter } from "next/router"
import { useGetTransactionById } from "@/api/admin/transaction/get-transaction-by-id"

import {
  AdminWalletTransaction,
  Transaction as TransactionTypes,
} from "@/types/types"
import { Dialog } from "@/components/ui/dialog"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { Icons } from "@/components/icons"
import ReviewDispute from "@/components/modals/ReviewDispute"
import TransactionCustomer from "@/components/transactions/TransactionCustomer"
import TransactionReceipt from "@/components/transactions/TransactionReceipt"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function Transaction() {
  const router = useRouter()
  const { id } = router.query
  const { data: transaction, isLoading } = useGetTransactionById(id as string)
  const [isReviewDisputeOpen, setIsReviewDisputeOpen] = useState(false)
  return (
    <AdminDashboardLayout>
      {isLoading ? <Spinner /> : null}
      <section className="my-11">
        <PageHeaderWithLink
          href={`/admin/transactions`}
          title="Back to all transactions"
        />
      </section>
      <section className="mb-7">
        <div className="hidden items-center justify-between rounded-2xl bg-yellow-light px-3 py-3.5">
          <div className="flex items-center gap-3">
            <Icons.alertCircle fill={"#F69421"} className="text-white" />
            <Typography>A dispute was loggged for this transaction</Typography>
          </div>
          <div
            onClick={() => setIsReviewDisputeOpen(true)}
            className="flex cursor-pointer items-center gap-3"
          >
            <Typography className="text-sm font-semibold">Review</Typography>
            <Icons.rightArrow className="h-3 w-3 text-primary" />
          </div>
        </div>
      </section>
      <section className="mt-5 grid grid-cols-5 gap-[25px]">
        <div className="col-span-2">
          <TransactionCustomer
            kind="admin"
            transaction={
              transaction?.data as TransactionTypes & AdminWalletTransaction
            }
          />
        </div>
        <div className="col-span-3">
          <TransactionReceipt
            kind="admin"
            transaction={
              transaction?.data as TransactionTypes & AdminWalletTransaction
            }
          />
        </div>
      </section>
      <Dialog open={isReviewDisputeOpen} onOpenChange={setIsReviewDisputeOpen}>
        <ReviewDispute
          close={() => setIsReviewDisputeOpen(false)}
          transaction={transaction?.data as AdminWalletTransaction}
        />
      </Dialog>
    </AdminDashboardLayout>
  )
}
