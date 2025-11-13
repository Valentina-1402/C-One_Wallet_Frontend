import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface RemoveOrgMemberPropTypes {
  id: string
}

const removeOrganizationMember = async ({
  id,
}: RemoveOrgMemberPropTypes) => {
  const { data } = await api.delete(
    `${API_ENDPOINTS.ORGANIZATIONMEMBER}/${id}/delete`,
  )
  return data.data
}

export const useRemoveOrganizationMemberMutation = () => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: removeOrganizationMember,
    onSuccess: () => {
      successToast("Member Removed")
      queryClient.refetchQueries(["orgMembers"], { exact: true })
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
