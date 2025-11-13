import { useRouter } from "next/router"
import { useGetCustomer } from "@/api/admin/customer/get-customer"

import { AdminCustomer } from "@/types/types"
import { returnCustomerTabs } from "@/lib/data"
import Spinner from "@/components/Spinner"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import CustomerDetailsComp from "@/components/customer/CustomerDetails"
import CustomerDetailsLayout from "@/components/layouts/CustomerDetailsLayout"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function CustomerDetails() {
  const router = useRouter()
  const { id } = router.query
  const { data, isLoading } = useGetCustomer(id as string)
  return (
    <AdminDashboardLayout>
      <section className="my-11">
        <PageHeaderWithLink href="/admin/customers" title="Back to customers" />
      </section>
      <CustomerDetailsLayout
        tabs={returnCustomerTabs(data?.data as AdminCustomer)}
        data={data?.data}
      >
        <CustomerDetailsComp data={data?.data as AdminCustomer} />
        {isLoading && <Spinner />}
      </CustomerDetailsLayout>
    </AdminDashboardLayout>
  )
}
