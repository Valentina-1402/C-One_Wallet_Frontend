import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

type SyncWalletPayload = {
  accountNumber: string
  accountName: string
}

const syncWallet = async (payload: SyncWalletPayload) => {
  const { data } = await api.post<unknown>(
    `${API_ENDPOINTS.WALLETPROVIDERS}/sync/link`,
    payload
  )
  return data
}

export const useSyncWallet = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: syncWallet,
    onSuccess: () => {
      queryClient.invalidateQueries(["organizations"])
    },
    onError: (e) => {
      console.error(e)
    },
  })
}
