import { useMutation } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface acceptInvitePropTypes {
  payload: {
    token: string
  }
}

const acceptInvite = async ({ payload }: acceptInvitePropTypes) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.ORGANIZATIONMEMBER}/invite/accept`,
    payload
  )
  return data.data
}

export const useAcceptInvite = () => {
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: acceptInvite,
    onSuccess: () => {
      successToast("Invitation Accepted")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
