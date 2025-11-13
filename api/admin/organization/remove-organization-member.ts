import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  AdminUpdateOrganizationMemberRoleResponse,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

type RemoveOrganizationMemberPayload = {
  organizationId: string
  memberId: string
}

const removeOrganizationMember = async (
  payload: RemoveOrganizationMemberPayload
) => {
  const { data } = await api.put<
    ResponseInterface<AdminUpdateOrganizationMemberRoleResponse>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${payload.organizationId}/remove-member`,
    { memberId: payload.memberId }
  )
  return data
}

export const useRemoveOrganizationMember = () => {
  const { errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: removeOrganizationMember,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["admin", "organization-members"])
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
