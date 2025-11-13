import { useRouter } from "next/router"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage, logoutDetails } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const deleteOrganization = async ({
  organizationId,
}: {
  organizationId: string
}) => {
  const { data } = await api.delete(
    `${API_ENDPOINTS.ORGANIZATION}/${organizationId}`
  )
  return data.data
}

export const useDeleteOrganzationMutation = () => {
  const { successToast, errorToast } = useNotification()
  const router = useRouter()
  return useMutation({
    mutationFn: deleteOrganization,
    onSuccess: () => {
      successToast("Organization removed successfully")
      logoutDetails()
      router.push("/login")
    },
    onError: (e: AxiosError) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
