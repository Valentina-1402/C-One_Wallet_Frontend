import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

type EditOrganizationPayload = {
  organizationId: string
  data: {
    name: string
    email?: string
    phoneNumber?: string
    address1?: string
    address2?: string
    buildingNumber?: string
  }
}

const editOrganization = async (payload: EditOrganizationPayload) => {
  const { data } = await api.patch(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${payload.organizationId}`,
    { ...payload.data }
  )
  return data
}

export const useEditOrganization = () => {
  const { errorToast, successToast } = useNotification()

  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: editOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries(["admin", "organizations"])
      successToast("Organization updated successfully")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
