import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const cancelCard = async ({ cardId }: { cardId: string }) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CARDS}/core/card/cancel`,
    { cardId }
  )
  return data
}

export const useCancelcard = () => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cancelCard,
    onSuccess: () => {
      successToast("Card blocked")
      queryClient.invalidateQueries(["admin", "cards"])
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
