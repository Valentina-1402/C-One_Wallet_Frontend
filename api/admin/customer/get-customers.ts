import { useQuery } from "@tanstack/react-query"

import {
  AdminCustomer,
  FetchDataOptions,
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getCustomers = async (payload: QueryPayload) => {
  const res = await api.get<
    ResponseInterface<GenericQueryResponse<AdminCustomer>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CUSTOMER}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return res.data
}

export const useGetCustomers = (fetchDataOptions: FetchDataOptions) => {
  return useQuery({
    queryKey: ["admin", "customers", fetchDataOptions],
    queryFn: () =>
      getCustomers({
        page: fetchDataOptions?.pageIndex,
        limit: fetchDataOptions?.pageSize,
      }),
    onError: (e) => {
      console.error("error:", e)
    },
  })
}
