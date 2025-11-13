import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"

export type WalletTier = {
  id: number
  description: string
  tier: string
}

const getWalletTiers = async () => {
  const { data } = await api.get<WalletTier[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/wallet-tiers`
  )
  return data
}

export const useGetWalletTiers = () => {
  return useQuery({
    queryKey: ["admin", "wallet-tiers"],
    queryFn: () => getWalletTiers(),
  })
}
