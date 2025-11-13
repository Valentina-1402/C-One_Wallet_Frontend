import { useMutation } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface InviteOrgMemberPropTypes {
  payload: {
    email: string
    url: string
    firstName: string
    lastName: string
    role: string
  }
}

const inviteOrganizationMember = async ({
  payload,
}: InviteOrgMemberPropTypes) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.ORGANIZATIONMEMBER}/invite`,
    payload
  )
  return data.data
}

export const useInviteOrganizationMemberMutation = () => {
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: inviteOrganizationMember,
    onSuccess: () => {
      successToast("Invite sent")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
