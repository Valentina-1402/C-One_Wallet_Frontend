import { useQuery } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getTransactionById = async (id: string) => {
  const { data } = await api.get(
    `${API_ENDPOINTS.WALLET}/transactions/by-id/${id}`
  )
  return data.data
}

export const useGetTransactionbyId = (id: string) => {
  return useQuery({
    queryKey: ["transactions", id],
    queryFn: () => getTransactionById(id),
    enabled: id !== undefined,
  })
}
