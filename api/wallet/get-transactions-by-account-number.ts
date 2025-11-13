import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { AdminWalletTransaction, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getWalletTransactions = async (accountNumber: string) => {
  const { data } = await api.get<ResponseInterface<AdminWalletTransaction[]>>(
    `${API_ENDPOINTS.WALLET}/transactions/account/${accountNumber}`
  )
  return data
}
export const useGetTransactionsByAccountNumber = (accountNumber: string) => {
  const router = useRouter()
  return useQuery({
    queryKey: ["wallets", accountNumber, "transactions"],
    queryFn: () => getWalletTransactions(accountNumber),
    enabled:
      router.isReady && accountNumber !== undefined && accountNumber !== null,
  })
}
