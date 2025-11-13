import { useRouter } from "next/router"
import { useGetKycVerification } from "@/api/admin/kyc-verification/get-kyc-verification"
import { statusColors } from "@/table-schemas/kyc-verification-schema"

import { cn } from "@/lib/utils"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { CustomerVerifyKycContent } from "@/components/customer/CustomerVerifyKycContent"
import { CustomerVerifyKycHeader } from "@/components/customer/CustomerVerifyKycHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function SingleKyc() {
  const router = useRouter()
  const { id } = router.query
  const { data: kyc, isLoading } = useGetKycVerification(id as string)
  return (
    <AdminDashboardLayout>
      {isLoading ? (
        <Spinner />
      ) : (
        <>
          <section className="my-11">
            <div className="flex items-center justify-between">
              <PageHeaderWithLink
                href={"/admin/kyc-verification"}
                title={`Back to KYC verification`}
              />
              <Typography className="mt-1 flex items-center gap-2 text-sm text-grey-alternate">
                KYC Status{" "}
                <span
                  className={cn(
                    "ml-2 capitalize",
                    statusColors({ color: kyc?.data?.status })
                  )}
                >
                  {kyc?.data?.status === "pending"
                    ? "Pending..."
                    : kyc?.data?.status}
                </span>
              </Typography>
            </div>
          </section>
          <section className="pb-9">
            <CustomerVerifyKycHeader kycVerification={kyc?.data} />
          </section>
          <CustomerVerifyKycContent kycVerification={kyc?.data} />
        </>
      )}
    </AdminDashboardLayout>
  )
}
