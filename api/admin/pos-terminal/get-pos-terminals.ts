import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"

export type FakeGetPosTerminalsResponse = {
  id: number
  serialNumber: number
  terminalId: number
  associatedWallet: string
  requestDate: string
  requestedBy: string
  status: "assigned" | "disabled" | "unassigned"
}

const getPosTerminals = async () => {
  const { data } = await api.get<FakeGetPosTerminalsResponse[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/pos-terminals`
  )
  return data
}

export const useGetPosTerminals = () => {
  return useQuery({
    queryKey: ["admin", "pos-terminals"],
    queryFn: () => getPosTerminals(),
  })
}
