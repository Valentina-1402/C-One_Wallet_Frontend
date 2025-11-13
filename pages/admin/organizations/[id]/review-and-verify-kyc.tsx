import { useRouter } from "next/router"
import { useGetOrganizationById } from "@/api/admin/organization/get-organization-by-id"
import { renderOrganizationStatus } from "@/table-schemas/organization_schema"

import { AdminOrganizations, VerificationStatus } from "@/types/types"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import AdminDashboardLayout from "@/components/admin/layouts/AdminDashboardLayout"
import { ReviewAndVerifyKycDetailsContent } from "@/components/admin/organization/ReviewAndVerifyKycDetailsContent"
import { ReviewAndVerifyOrganizationDetailsHeader } from "@/components/admin/organization/ReviewAndVerifyOrganizationDetailsHeader"
import { PageHeaderWithLink } from "@/components/utility/PageHeaderContent"

export default function ReviewAndVerifyKyc() {
  const router = useRouter()
  const { id } = router.query
  const { data: organization, isLoading } = useGetOrganizationById(id as string)
  return (
    <AdminDashboardLayout>
      {isLoading && <Spinner />}
      <section className="my-11">
        <div className="flex items-center justify-between">
          <PageHeaderWithLink
            href={`/admin/organizations/${id}`}
            title={`Back to ${organization?.data?.name}`}
          />
          <Typography className="mt-1 flex items-center gap-2 text-sm text-grey-alternate">
            KYC Status{" "}
            {renderOrganizationStatus(
              organization?.data?.verificationStatus as VerificationStatus
            )}
          </Typography>
        </div>
      </section>
      <section className="pb-9">
        <ReviewAndVerifyOrganizationDetailsHeader
          organization={organization?.data as AdminOrganizations}
        />
      </section>
      <ReviewAndVerifyKycDetailsContent
        organization={organization?.data as AdminOrganizations}
      />
    </AdminDashboardLayout>
  )
}
