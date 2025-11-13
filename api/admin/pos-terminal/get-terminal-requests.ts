import { useQuery } from "@tanstack/react-query"

import api from "@/lib/http"

export interface FakeGetTerminalRequestsResponse {
  id: number
  address: string
  state: string
  requestDate: string
  nameOnCard: string
  status: "delivered" | "pending" | "processing"
}

const getTerminalRequests = async () => {
  const { data } = await api.get<FakeGetTerminalRequestsResponse[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/pos-terminals/terminal-requests`
  )
  return data
}

export const useGetTerminalRequests = () => {
  return useQuery({
    queryKey: ["admin", "pos-terminals", "terminal-requests"],
    queryFn: () => getTerminalRequests(),
  })
}
