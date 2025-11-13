import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export interface GetSummaryList {
  reportSummaries: ReportSummary[]
  activeWalletCount: number
}

export interface ReportSummary {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  organizationId: string
  openingBalance: number
  closingBalance: number
  totalCredits: number
  totalDebits: number
  cummulativeCredits: number
  cummulativeDebits: number
  totalWalletCount: number
  transactionsCount: number
  cummulativeTransactionsCount: number
  reportDate: string
  deleted_at: null
}

type QueryPayload = {
  pageSize?: number
  pageNumber?: number
  order?: "NEWEST_FIRST" | "OLDEST_FIRST"
  startDate?: string
  endDate?: string
}

const getSummaryList = async (
  organizationId: string,
  queryPayload?: QueryPayload
) => {
  const { data } = await api.get<ResponseInterface<GetSummaryList>>(
    `${API_ENDPOINTS.WALLET}/activities/list-summaries/${organizationId}?${
      queryPayload?.startDate ? "startDate" : ""
    }=${queryPayload?.startDate + "&"}${
      queryPayload?.endDate ? "endDate" : ""
    }=${queryPayload?.endDate + "&"}`
  )
  return data
}

export const useGetSummaryList = (
  organizationId: string,
  queryPayload?: QueryPayload
) => {
  const router = useRouter()
  return useQuery({
    queryKey: [
      "wallets",
      "activities",
      "list-summaries",
      organizationId,
      queryPayload,
    ],
    enabled: router.isReady && !!organizationId,
    queryFn: () => getSummaryList(organizationId, queryPayload),
  })
}
