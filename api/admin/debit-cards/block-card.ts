import { useMutation, useQueryClient } from "@tanstack/react-query"

import { BlockCardResponse, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const blockCard = async ({ cardId }: { cardId: string }) => {
  const { data } = await api.post<ResponseInterface<BlockCardResponse>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CARDS}/core/card/block`,
    { cardId }
  )
  return data
}

export const useBlockCard = () => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: blockCard,
    onSuccess: () => {
      successToast("Card frozen")
      queryClient.invalidateQueries(["admin", "cards"])
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
