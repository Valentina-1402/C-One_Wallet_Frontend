import { useEffect } from "react"
import { useGetOrganizations } from "@/api/organization/get-organizations"
import { useSetOrganzationMutation } from "@/api/organization/set-organization-token"
import { useOrganizationContext } from "@/context/OrganizationContext"
import Cookies from "js-cookie"

import { displayErrorMessage } from "@/lib/utils"
import { notify } from "@/components/ui/toast"
import Spinner from "@/components/Spinner"
import { Typography } from "@/components/Typography"
import FeedbackLayout from "@/components/layouts/FeedbackLayout"

export default function AccountCreated() {
  const inviteToken = Cookies.get("c1-inviteToken")
  const { setCurrentOrganization } = useOrganizationContext()

  const {
    mutate,
    isLoading: settingOrganization,
    error: setOrgError,
  } = useSetOrganzationMutation()

  const {
    isInitialLoading: fetchingOrganiztions,
    refetch: getOrganizations,
    data,
    error,
  } = useGetOrganizations()

  useEffect(() => {
    if (inviteToken) {
      Cookies.remove("c1-inviteToken")
    }
    getOrganizations()
      .then(({ data }) => {
        if (data?.length) {
          Cookies.set("c1-orgId", data[0]?.id)
          setCurrentOrganization(data[0])
          mutate({ organizationId: data[0]?.id })
        }
        return data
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
    <>
      {fetchingOrganiztions ? (
        <Spinner text="Fetching All Organizations..." />
      ) : (
        <FeedbackLayout
          title="Account Created Successfully!"
          linkText="Set up 2FA"
          linkPath="/setup-2fa"
          secondaryLinkText="I'll do this later"
          secondaryLinkPath={
            data?.length ? "/dashboard" : "/create-organization"
          }
        >
          <Typography className="text-center leading-[26px]" variant="muted">
            Next, set up a Two-factor Authentication (2FA) to secure your
            CafeOne Wallet account
          </Typography>
          {settingOrganization && (
            <Spinner text="Setting Current Organization..." />
          )}
        </FeedbackLayout>
      )}
    </>
  )
}
