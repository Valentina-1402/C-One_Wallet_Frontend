import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"

export interface GetBillPayments {
  id: number
  paymentBy: string
  amount: string
  billType: "airtime purchase"
  createdAt: string
  associatedWallet: string
  status: "cancelled" | "completed" | "pending"
}

const getBillPayments = async () => {
  const { data } = await api.get<GetBillPayments[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/bill-payments`
  )
  return data
}

export const useGetBillPayments = () => {
  return useQuery({
    queryKey: ["admin", "bill-payments"],
    queryFn: () => getBillPayments(),
  })
}
