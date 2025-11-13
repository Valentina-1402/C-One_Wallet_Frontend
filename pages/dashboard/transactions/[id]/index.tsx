import { useRouter } from "next/router"
import { useGetTransactionbyId } from "@/api/transactions/get-transaction-by-id"

import Spinner from "@/components/Spinner"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import TransactionCustomer from "@/components/transactions/TransactionCustomer"
import TransactionReceipt from "@/components/transactions/TransactionReceipt"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function Transaction() {
  const router = useRouter()
  const { id } = router.query
  const { data: transaction, isLoading } = useGetTransactionbyId(id as string)
  return (
    <DashboardLayout
      header={
        <PageHeaderWithLink
          href="/dashboard/transactions"
          title="All Transactions"
        />
      }
    >
      <section className="mt-5 grid grid-cols-5 gap-[25px]">
        <div className="col-span-2">
          <TransactionCustomer transaction={transaction} />
        </div>
        <div className="col-span-3">
          <TransactionReceipt transaction={transaction} />
        </div>
      </section>
      {isLoading && <Spinner />}
    </DashboardLayout>
  )
}
