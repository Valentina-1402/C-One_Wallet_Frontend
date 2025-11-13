import { useQuery } from "@tanstack/react-query"

import {
  AdminWalletTransaction,
  FetchDataOptions,
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getTransactions = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<AdminWalletTransaction>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.TRANSACTIONS}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}

export const useGetTransactions = (fetchDataOptions: FetchDataOptions) => {
  return useQuery({
    queryKey: ["admin", "transactions", fetchDataOptions],
    queryFn: () =>
      getTransactions({
        page: fetchDataOptions.pageIndex,
        limit: fetchDataOptions.pageSize,
      }),
  })
}
