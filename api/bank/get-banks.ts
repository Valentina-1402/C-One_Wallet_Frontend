import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { Banks } from "@/types/types"
import { useQuery } from "@tanstack/react-query"

const getBanks = async (): Promise<Banks[]> => {
  const { data } = await api.get(`${API_ENDPOINTS.WALLETPROVIDERS}/banks`)
  return data.data
}

export const useGetBanksQuery = () => {
  return useQuery({
    queryKey: ["banks"],
    queryFn: getBanks
  })
}