import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  AdminUpdateOrganizationMemberRoleResponse,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

type UpdateOrganizationMemberRolePayload = {
  organizationId: string
  memberId: string
  memberRole: string
}

const updateOrganizationMemberRole = async (
  payload: UpdateOrganizationMemberRolePayload
) => {
  const { data } = await api.patch<
    ResponseInterface<AdminUpdateOrganizationMemberRoleResponse>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${payload.organizationId}/members/${payload.memberId}`,
    { memberRole: payload.memberRole }
  )
  return data
}

export const useUpdateOrganizationMemberRole = () => {
  const { errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateOrganizationMemberRole,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["admin", "organization-members"])
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
