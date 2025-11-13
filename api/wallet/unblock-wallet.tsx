import { useRouter } from "next/router"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const unblockWallet = async ({ accountNumber }: { accountNumber: string }) => {
  const { data } = await api.post(`${API_ENDPOINTS.WALLET}/unblock`, {
    accountNumber,
  })
  return data.data
}

export const useUnblockWalletMutation = () => {
  const queryClient = useQueryClient()
  const router = useRouter()
  const { errorToast } = useNotification()
  const { accountId } = router.query
  return useMutation({
    mutationFn: unblockWallet,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["wallets", accountId], { exact: true })
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
      console.error(e)
    },
  })
}
