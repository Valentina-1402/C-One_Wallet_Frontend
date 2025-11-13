import { useEffect } from "react"
import { useRouter } from "next/router"
import { useOrganizationContext } from "@/context/OrganizationContext"

import useNotification from "@/components/useNotification"

const useCheckOrgVerification = () => {
  const { currentOrganization } = useOrganizationContext()
  const { errorToast } = useNotification()
  const router = useRouter()
  useEffect(() => {
    if (currentOrganization?.verificationStatus) {
      if (currentOrganization?.verificationStatus !== "approved") {
        errorToast("Company account verification is not complete")
        router.push("/dashboard")
      }
    }
  }, [])

  return {
    currentOrganization,
  }
}

export default useCheckOrgVerification
