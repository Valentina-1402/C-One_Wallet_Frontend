import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"

export interface GetNubanTransactions {
  id: number
  accountNumber: string
  bankName: string
  bankCode: string
  createdAt: string
  associatedWallet: AssociatedWallet
  status: "permanent" | "temporary"
}

export interface AssociatedWallet {
  type: string
  id: number
  customer: Customer
}

export interface Customer {
  name: string
}

const getNubanTransactions = async () => {
  const { data } = await api.get<GetNubanTransactions[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/nuban`
  )
  return data
}

export const useGetNubanTransactions = () => {
  return useQuery({
    queryKey: ["admin", "nuban"],
    queryFn: () => getNubanTransactions(),
  })
}
