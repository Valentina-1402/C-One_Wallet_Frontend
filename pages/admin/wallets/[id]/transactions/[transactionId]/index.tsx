import { useRouter } from "next/router"
import { useGetTransactionById } from "@/api/admin/transaction/get-transaction-by-id"

import { AdminWalletTransaction, Transaction } from "@/types/types"
import Spinner from "@/components/Spinner"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import TransactionCustomer from "@/components/transactions/TransactionCustomer"
import TransactionReceipt from "@/components/transactions/TransactionReceipt"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function WalletTransaction() {
  const router = useRouter()
  const { id, transactionId } = router.query
  const { data: transaction, isLoading } = useGetTransactionById(
    transactionId as string
  )
  return (
    <AdminDashboardLayout>
      {isLoading ? <Spinner /> : null}
      <section className="my-11">
        <PageHeaderWithLink
          href={`/admin/wallets/${id}/transactions`}
          title="Back to all transactions"
        />
      </section>
      <section className="mt-5 grid grid-cols-5 gap-[25px]">
        <div className="col-span-2">
          <TransactionCustomer
            kind="admin"
            transaction={
              transaction?.data as Transaction & AdminWalletTransaction
            }
          />
        </div>
        <div className="col-span-3">
          <TransactionReceipt
            kind="admin"
            transaction={
              transaction?.data as Transaction & AdminWalletTransaction
            }
          />
        </div>
      </section>
    </AdminDashboardLayout>
  )
}
