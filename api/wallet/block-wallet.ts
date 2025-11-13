import { useRouter } from "next/router"
import { QueryClient, useMutation } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface BlockWalletPayload {
  accountNumber: string
}

const queryClient = new QueryClient()

const blockWallet = async ({ accountNumber }: BlockWalletPayload) => {
  const { data } = await api.post(`${API_ENDPOINTS.WALLET}/block`, {
    accountNumber,
  })
  return data.data
}

export const useBlockWalletMutation = () => {
  const { errorToast } = useNotification()
  const router = useRouter()
  const { id, accountId } = router.query
  return useMutation({
    mutationFn: blockWallet,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [API_ENDPOINTS.WALLET, accountId],
      })
      router.push(`/dashboard/wallets/${id}/associated-accounts/${accountId}`)
    },
    onError: (error: Error) => {
      console.error(error)
      errorToast(displayErrorMessage(error))
    },
  })
}
