import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import { notify } from "@/components/ui/toast"

export interface GetSummaryReport {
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
  activeWalletCount: number
}

const getReportSummary = async (organizationId: string, date?: string) => {
  const { data } = await api.get<ResponseInterface<GetSummaryReport>>(
    `${API_ENDPOINTS.WALLET}/activities/report-summary/${organizationId}${
      date ? "?date=" + date : ""
    }`
  )
  return data
}

export const useGetReportSummary = (organizationId: string, date?: string) => {
  const router = useRouter()
  return useQuery({
    queryKey: ["wallets", "activities", organizationId, date],
    enabled: router.isReady && !!organizationId,
    queryFn: () => getReportSummary(organizationId, date),
    onError: (e) => {
      notify.error(displayErrorMessage(e))
    },
    retry: false,
  })
}
