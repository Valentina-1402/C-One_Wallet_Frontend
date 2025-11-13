import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  AdminVerifyOrganizationPayload,
  AdminVerifyOrganizationResponse,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const verifyOrganization = async (payload: AdminVerifyOrganizationPayload) => {
  const res = await api.post<
    ResponseInterface<AdminVerifyOrganizationResponse>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${payload.id}/verify`,
    { verify: payload.verify }
  )
  return res.data
}

export const useAdminVerifyOrganization = (id: string) => {
  const { errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: verifyOrganization,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["admin", "organizations", id])
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
