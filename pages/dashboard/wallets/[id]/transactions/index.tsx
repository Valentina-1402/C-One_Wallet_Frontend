import { useRouter } from "next/router"
import { useCustomerQuery } from "@/api/customer/get-customer"

import { Customer } from "@/types/types"
import { returnWalletTabs } from "@/lib/data"
import Spinner from "@/components/Spinner"
import CustomerTransactions from "@/components/customer/CustomerTransactions"
import CustomerDetailsLayout from "@/components/layouts/CustomerDetailsLayout"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function Transactions() {
  const router = useRouter()
  const { id } = router.query
  const { data: customer, isLoading } = useCustomerQuery(id as string)
  return (
    <DashboardLayout
      header={
        <PageHeaderWithLink
          href="/dashboard/wallets"
          title="Back to Customers"
        />
      }
    >
      {isLoading ? <Spinner /> : null}
      <CustomerDetailsLayout
        tabs={returnWalletTabs(customer as Customer)}
        data={customer}
      >
        <CustomerTransactions data={customer as Customer} />
      </CustomerDetailsLayout>
    </DashboardLayout>
  )
}
