import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"

export type WalletCharges = {
  id: number
  organizationName: string
  transfer: number
  billPayment: number
  posTransaction: number
  status: "active" | "inactive"
}

const getWalletCharges = async () => {
  const { data } = await api.get<WalletCharges[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/wallet-charges`
  )
  return data
}

export const useGetWalletCharges = () => {
  return useQuery({
    queryKey: ["admin", "wallet-charges"],
    queryFn: () => getWalletCharges(),
  })
}
