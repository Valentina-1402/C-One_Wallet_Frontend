import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export interface GetWalletActivityLog {
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: null
  internalAccountId: string
  activityName: string
  description: string
  type: string
  eventId: string
  organizationWalletSummaryId: string
  organizationId: string
  activityDate: string
  crdr: null | string
  senderReceiverInfo: SenderReceiverInfo | null
  transactionId: null | string
  amount: number | null
  balance: number | null
  deleted_at: null
}

export interface SenderReceiverInfo {
  to: To
  from: From
}

export interface From {
  bankName: string
  bankCode: string
  accountName: string
  accountNumber: string
}

export interface To {
  internalAccountId: string
  name: string
  balance: number
  organizationId: string
}

export type TransactionCategory =
  | "wallet_to_wallet"
  | "bank_to_wallet"
  | "wallet_to_bank"
export type TransactionType = "cr" | "dr"
type QueryPayload = {
  pageSize?: number
  pageNumber?: number
  order?: "NEWEST_FIRST" | "OLDEST_FIRST"
  minimumAmount?: number
  maximumAmount?: number
  startDate?: string
  endDate?: string
  internalAccountId?: string
  reportSummaryId?: string
  type?: TransactionType
  transactionCategory?: TransactionCategory
}

const getWalletActivityLog = async (
  organizationId: string,
  queryPayload?: QueryPayload
) => {
  const { data } = await api.get<ResponseInterface<GetWalletActivityLog[]>>(
    `${API_ENDPOINTS.WALLET}/activities/by-organization/${organizationId}?${
      queryPayload?.internalAccountId ? "internalAccountId" : ""
    }=${queryPayload?.internalAccountId + "&"}${
      queryPayload?.reportSummaryId ? "reportSummaryId" : ""
    }=${queryPayload?.reportSummaryId + "&"}${
      queryPayload?.transactionCategory ? "transactionCategory" : ""
    }=${queryPayload?.transactionCategory + "&"}${
      queryPayload?.type ? "type" : ""
    }=${queryPayload?.type + "&"}${
      queryPayload?.minimumAmount ? "minimumAmount" : ""
    }=${queryPayload?.minimumAmount + "&"}${
      queryPayload?.maximumAmount ? "maximumAmount" : ""
    }=${queryPayload?.maximumAmount + "&"}${
      queryPayload?.startDate ? "startDate" : ""
    }=${queryPayload?.startDate + "&"}${
      queryPayload?.endDate ? "endDate" : ""
    }=${queryPayload?.endDate + "&"}`
  )
  return data
}

export const useGetWalletActivityLog = (
  organizationId: string,
  queryPayload?: QueryPayload
) => {
  const router = useRouter()
  return useQuery({
    queryKey: [
      "wallets",
      "activities",
      "by-organization",
      organizationId,
      queryPayload,
    ],
    enabled: router.isReady && !!organizationId,
    queryFn: () => getWalletActivityLog(organizationId, queryPayload),
  })
}
