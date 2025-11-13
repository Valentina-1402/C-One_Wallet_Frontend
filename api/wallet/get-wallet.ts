import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { Wallet } from "@/types/types"
import { useQuery } from "@tanstack/react-query"
import { useRouter } from "next/router"

const getWallet = async (walletId: string): Promise<Wallet> => {
  const { data } = await api.get(`${API_ENDPOINTS.WALLET}/getById/${walletId}`)
  return data.data
}


export const useGetWalletQuery = (walletId: string) => {
  const router = useRouter();
  return useQuery({
    queryKey: ["wallets", walletId],
    enabled: router.isReady,
    queryFn: () => getWallet(walletId)
  })
}