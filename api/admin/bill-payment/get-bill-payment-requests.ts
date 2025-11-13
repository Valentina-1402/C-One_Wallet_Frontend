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

const getBillPaymentRequests = async () => {
  const { data } = await api.get<GetBillPayments[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/bill-payments/bill-payment-requests`
  )
  return data
}

export const useGetBillPaymentRequests = () => {
  return useQuery({
    queryKey: ["admin", "bill-payment-requests"],
    queryFn: () => getBillPaymentRequests(),
  })
}
