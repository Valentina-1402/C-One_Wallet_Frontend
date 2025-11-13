import { useQuery } from "@tanstack/react-query"

import { ResponseInterface, Wallet } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getWallet = async (id: string) => {
  const { data } = await api.get<ResponseInterface<Wallet>>(
    `${API_ENDPOINTS.ADMIN}/wallets/${id}`
  )
  return data
}

export const useGetWallet = (id: string) => {
  return useQuery({
    queryKey: ["admin", "wallets", id],
    queryFn: () => getWallet(id),
    enabled: id !== null && id !== undefined,
    onError: (e) => {
      console.error(e)
    },
  })
}
