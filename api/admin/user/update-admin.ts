import { useMutation } from "@tanstack/react-query"

import { CreateResponse, GetAdminUsersResponse } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import { notify } from "@/components/ui/toast"

type UpdateAdminPayload = {
  userId: string
  activate: boolean
}

const updateAdmin = async (payload: UpdateAdminPayload) => {
  const { data } = await api.patch<CreateResponse<GetAdminUsersResponse>>(
    `${API_ENDPOINTS.ADMIN}/update`,
    payload
  )
  return data
}

export const useUpdateAdmin = () => {
  return useMutation({
    mutationFn: updateAdmin,
    onSuccess: () => {
      notify.success("User status updated successfully")
    },
    onError: (e) => {
      notify.error(displayErrorMessage(e))
    },
  })
}
