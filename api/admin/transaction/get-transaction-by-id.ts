import { useQuery } from "@tanstack/react-query"

import { AdminWalletTransaction, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getTransactionById = async (transactionId: string) => {
  const { data } = await api.get<ResponseInterface<AdminWalletTransaction>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.TRANSACTIONS}/${transactionId}`
  )
  return data
}

export const useGetTransactionById = (transactionId: string) => {
  return useQuery({
    queryKey: ["admin", "transactions", transactionId],
    queryFn: () => getTransactionById(transactionId),
    enabled: transactionId !== null && transactionId !== undefined,
  })
}
