import { useQuery } from "@tanstack/react-query"

import {
  FetchDataOptions,
  GenericQueryResponse,
  GetAdminWallet,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getAllWallets = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<GetAdminWallet>>
  >(
    `${API_ENDPOINTS.ADMIN}/wallets?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}

export const useGetAllWallets = (fetchDataOptions: FetchDataOptions) => {
  return useQuery({
    queryKey: ["admin", "wallets", fetchDataOptions],
    queryFn: () =>
      getAllWallets({
        page: fetchDataOptions?.pageIndex,
        limit: fetchDataOptions?.pageSize,
      }),
    onError: (e) => {
      console.error(e)
    },
  })
}
