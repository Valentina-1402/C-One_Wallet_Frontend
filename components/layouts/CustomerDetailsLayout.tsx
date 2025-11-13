import { useRouter } from "next/router"

import { AdminCustomer, Customer, TabItems } from "@/types/types"

import { AdminCustomerDetailsLayoutHeader } from "../admin/customer/AdminCustomerDetailsLayoutHeader"
import { CustomerDetailsLayoutHeader } from "../customer/CustomerDetailsLayoutHeader"
import Tabs from "../partials/Tabs"

interface PropTypes {
  children: React.ReactNode
  data?: Customer | AdminCustomer
  tabs: TabItems[]
}
export default function CustomerDetailsLayout({
  children,
  data,
  tabs,
}: PropTypes) {
  const router = useRouter()
  const onAdmin = router.pathname.startsWith("/admin")
  return (
    <>
      {onAdmin ? (
        <AdminCustomerDetailsLayoutHeader data={data as AdminCustomer} />
      ) : (
        <CustomerDetailsLayoutHeader data={data as Customer} />
      )}

      {data && <Tabs tabs={tabs} />}
      <section className="mt-6">{children}</section>
    </>
  )
}
