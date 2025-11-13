import { useQuery } from "@tanstack/react-query"

import {
  GenericQueryResponse,
  GetCardRequestsInterface,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getCardRequests = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<GetCardRequestsInterface>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CARDS}/request?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}

export const useGetCardRequests = (fetchDataOptions: {
  pageIndex: number
  pageSize: number
}) => {
  return useQuery({
    queryKey: ["admin", "card-requests"],
    queryFn: () =>
      getCardRequests({
        page: fetchDataOptions?.pageIndex,
        limit: fetchDataOptions?.pageSize,
      }),
  })
}
