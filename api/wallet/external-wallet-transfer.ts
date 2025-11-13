import { useRouter } from "next/router"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import Cookies from "js-cookie"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import useNotification from "@/components/useNotification"
import { displayErrorMessage } from "@/lib/utils"

const externalWalletTransfer = async (payload: any) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.WALLETPROVIDERS}/external/transfer`,
    payload
  )
  return data.data
}

export const useExternalWalletTransferMutation = () => {
  const router = useRouter()
  const { id } = router.query
  const queryClient = useQueryClient()
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: externalWalletTransfer,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["wallets"])
      Cookies.set("accountName", data.data.account_name)
      Cookies.set("amount", data.data.value_amount)
      router.push(`/dashboard/wallets/${id}/transfer-successful`)
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
