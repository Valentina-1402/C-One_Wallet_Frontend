import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

type AddOrganizationMemberPayload = {
  organizationId: string
  data: {
    email: string
    url: string
    firstName: string
    lastName: string
    role: string
  }
}

const addOrganizationMember = async ({
  organizationId,
  data: payload,
}: AddOrganizationMemberPayload) => {
  const { data } = await api.put(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${organizationId}/add-member`,
    payload
  )
  return data
}

export const useAddOrganizationMember = () => {
  const { errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: addOrganizationMember,
    onSuccess: () => {
      queryClient.invalidateQueries(["admin", "organization-members"])
      queryClient.invalidateQueries(["admin", "users"])
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
