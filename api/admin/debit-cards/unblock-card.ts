import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const unblockCard = async ({ cardId }: { cardId: string }) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CARDS}/core/card/unblock`,
    { cardId }
  )
  return data
}

export const useUnblockCard = () => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: unblockCard,
    onSuccess: () => {
      successToast("Card unfrozen")
      queryClient.invalidateQueries(["admin", "cards"])
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
