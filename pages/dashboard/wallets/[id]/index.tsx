import { useRouter } from "next/router"
import { useCustomerQuery } from "@/api/customer/get-customer"

import { Customer } from "@/types/types"
import { returnWalletTabs } from "@/lib/data"
import Spinner from "@/components/Spinner"
import CustomerDetailsComp from "@/components/customer/CustomerDetails"
import CustomerDetailsLayout from "@/components/layouts/CustomerDetailsLayout"
import DashboardLayout from "@/components/layouts/DashboardLayout"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function CustomerDetails() {
  const router = useRouter()
  const { id } = router.query
  const { data, isLoading } = useCustomerQuery(id as string)

  return (
    <DashboardLayout
      header={
        <PageHeaderWithLink
          href="/dashboard/wallets"
          title="Back to Customers"
        />
      }
    >
      <CustomerDetailsLayout
        tabs={returnWalletTabs(data as Customer)}
        data={data}
      >
        <CustomerDetailsComp data={data as Customer} />
        {isLoading && <Spinner />}
      </CustomerDetailsLayout>
    </DashboardLayout>
  )
}
