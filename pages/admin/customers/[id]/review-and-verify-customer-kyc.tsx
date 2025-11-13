import { useRouter } from "next/router"
import { useGetCustomer } from "@/api/admin/customer/get-customer"

import { AdminCustomer } from "@/types/types"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { CustomerVerifyKycContent } from "@/components/customer/CustomerVerifyKycContent"
import { CustomerVerifyKycHeader } from "@/components/customer/CustomerVerifyKycHeader"
import { Icons } from "@/components/icons"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function ReviewAndVerifyCustomerKyc() {
  const router = useRouter()
  const { id } = router.query
  const { data: customer, isLoading } = useGetCustomer(id as string)
  return (
    <AdminDashboardLayout>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <section className="my-11">
            <div className="flex items-center justify-between">
              <PageHeaderWithLink
                href={`/admin/customers/${id}`}
                title={`Back to customers`}
              />
              <Typography className="mt-1 flex items-center gap-2 text-sm text-grey-alternate">
                KYC Status{" "}
                {customer?.data?.tier !== "0" ? (
                  <span className="ml-2 flex items-center text-primary-alternate">
                    <Icons.verified className="mr-2 h-4 w-4" /> Verified
                  </span>
                ) : (
                  <span className="ml-2 text-primary-alternate">
                    Unverified
                  </span>
                )}
              </Typography>
            </div>
          </section>
          <section className="pb-9">
            <CustomerVerifyKycHeader
              customer={customer?.data as AdminCustomer}
            />
          </section>
          <CustomerVerifyKycContent
            customer={customer?.data as AdminCustomer}
          />
        </>
      )}
    </AdminDashboardLayout>
  )
}
