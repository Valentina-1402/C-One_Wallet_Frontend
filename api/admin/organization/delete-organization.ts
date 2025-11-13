import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const deleteOrganization = async ({
  organizationId,
}: {
  organizationId: string
}) => {
  const { data } = await api.delete(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${organizationId}`
  )
  return data
}

export const useDeleteOrganization = () => {
  const { errorToast, successToast } = useNotification()

  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: deleteOrganization,
    onSuccess: () => {
      queryClient.invalidateQueries(["admin", "organizations"])
      successToast("Organization deleted successfully")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
