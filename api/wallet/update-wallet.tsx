import { useMutation } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface UpdateWalletPayload {
  walletId: string
  accountName?: string
  currency?: string
}
const updateWallet = async (payload: UpdateWalletPayload) => {
  const { data } = await api.patch(`${API_ENDPOINTS.WALLET}/update`, payload)
  return data.data
}

export const useUpdateWalletMutation = () => {
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: updateWallet,
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
