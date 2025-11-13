import { useEffect } from "react"
import { useRouter } from "next/router"
import { useGetOrganizations } from "@/api/organization/get-organizations"
import { useSetOrganzationMutation } from "@/api/organization/set-organization-token"
import { useOrganizationContext } from "@/context/OrganizationContext"

import { OrganizationTypes } from "@/types/types"
import { getOrgId } from "@/lib/get-token"
import { displayErrorMessage } from "@/lib/utils"
import { notify } from "@/components/ui/toast"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import FeedbackLayout from "@/components/layouts/FeedbackLayout"

export default function OrganizationCreated() {
  const {
    refetch: getOrganizations,
    isInitialLoading,
    error,
  } = useGetOrganizations()
  const orgId = getOrgId()
  const { setCurrentOrganization } = useOrganizationContext()
  const { mutate, isLoading, error: setOrgError } = useSetOrganzationMutation()
  const router = useRouter()
  const { path, skipped, status } = router.query
  useEffect(() => {
    getOrganizations()
      .then(({ data }) => {
        if (data) {
          setCurrentOrganization(
            data.find(
              (org: OrganizationTypes) => org.id === orgId
            ) as OrganizationTypes
          )
          mutate({ organizationId: orgId as string })
        }
      })
      .catch((err) => {
        console.error(err)
      })
  }, [])
  if (error) {
    notify.error(displayErrorMessage(error))
  }
  if (setOrgError) {
    notify.error(displayErrorMessage(setOrgError))
  }
  return (
    <FeedbackLayout
      title="Organization Account Created"
      linkText="Verify Organization"
      linkPath={
        path
          ? `/verify-organization?path=${path}&skipped=${skipped}&status=${status}`
          : `/verify-organization?status=${status}`
      }
      secondaryLinkText="I'll do this later"
      secondaryLinkPath="/?verificationSkipped=true"
    >
      <Typography className="text-center leading-[26px]" variant="muted">
        Lastly, we need to verify your business/organization. kindly provide the
        necessary documents to speed up the verification process.
      </Typography>
      {isInitialLoading && <Spinner text="Fetching All Organizations..." />}
      {isLoading && <Spinner text="Setting Current Organization..." />}
    </FeedbackLayout>
  )
}
