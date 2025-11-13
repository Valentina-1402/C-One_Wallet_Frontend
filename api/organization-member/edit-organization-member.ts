import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface EditOrgMemberPropTypes {
  payload: {
    memberRole: string
    status: string
  }
  id: string
}

const editOrganizationMember = async ({
  payload,
  id,
}: EditOrgMemberPropTypes) => {
  const { data } = await api.put(
    `${API_ENDPOINTS.ORGANIZATIONMEMBER}/${id}`,
    payload
  )
  return data.data
}

export const useEditOrganizationMemberMutation = () => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: editOrganizationMember,
    onSuccess: () => {
      successToast("Member updated successfully")
      queryClient.refetchQueries(["orgMembers"], { exact: true })
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
