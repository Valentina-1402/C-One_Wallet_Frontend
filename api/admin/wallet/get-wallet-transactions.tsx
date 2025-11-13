import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import {
  ExternalAccountDetail,
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import usePagination from "@/hooks/usePagination"
import { convertToFilterFormat } from "@/components/ui/data-table/data-table-helpers"

export interface GetAdminWalletTransactionsResponse {
  id:                    string;
  amount:                number;
  type:                  string;
  memo:                  string;
  createdAt:             string;
  paymentMethod:         "bank_transfer" | "card" | "pos" | "wallet_to_wallet";
  status:                "pending" | "failed" | "successful";
  toAccount?:             Account;
  fromAccount:           Account;
  customerName:          string;
  externalRef:           null;
  organizationId:        string;
  yourTnxRef:            string;
  transactionId?:         string;
  externalAccountDetail: ExternalAccountDetail;
  sessionId:             string;
}

export interface Account {
  id:            string;
  accountNumber: string;
  name:          string;
}

export const getAdminWalletTransactions = async (
  payload: QueryPayload,
  id?: string
) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<GetAdminWalletTransactionsResponse>>
  >(
    `${API_ENDPOINTS.ADMIN}/wallets/${id}/transactions?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
export const useGetAdminWalletTransactions = (id: string, payload?: QueryPayload) => {
  const { pageIndex, pageSize, columnFilters, filters } = usePagination()
  const router = useRouter()
  const isFiltered = columnFilters.length > 0
  console.log("columnFilters: ", columnFilters)

  const searchObject = isFiltered
    ? { [columnFilters[0]?.id]: `${columnFilters[0]?.value}` }
    : {}
  return useQuery({
    queryKey: [
      "admin",
      "wallets",
      id,
      "transactions",
      { pageIndex, pageSize },
      columnFilters,
      filters,
    ],
    queryFn: () =>
      getAdminWalletTransactions(
        {
          page: payload?.page ?? pageIndex,
          limit: payload?.limit ?? pageSize,
          filter: JSON.stringify({
            ...searchObject,
            ...convertToFilterFormat(filters),
          }),
        },
        id
      ),
    enabled: router.isReady && id !== undefined && id !== null,
    keepPreviousData: true,
  })
}
