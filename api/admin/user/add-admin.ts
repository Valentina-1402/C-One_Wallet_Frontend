import { useMutation } from "@tanstack/react-query"

import { CreateResponse } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import { notify } from "@/components/ui/toast"

type AddAdminPayload = {
  email: string
  firstName: string
  lastName: string
  role: string
  loginUrl: string
}

export interface AddAdminResponse {
  emailAddress: string
  firstName: string
}

const addAdmin = async (payload: AddAdminPayload) => {
  const { data } = await api.post<CreateResponse<AddAdminResponse>>(
    `${API_ENDPOINTS.ADMIN}/create`,
    payload
  )
  return data
}

export const useAddAdmin = () => {
  return useMutation({
    mutationFn: addAdmin,
    onSuccess: (data) => {
      notify.success("Invite sent out successfully")
    },
    onError: (e) => {
      notify.error(displayErrorMessage(e))
    },
  })
}
