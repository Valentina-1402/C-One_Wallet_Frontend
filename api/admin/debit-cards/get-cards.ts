import { useQuery } from "@tanstack/react-query"

import {
  GenericQueryResponse,
  GetCardsInterface,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getCards = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<GetCardsInterface>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CARDS}/core/card?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}

export const useGetCards = (fetchDataOptions: {
  pageIndex: number
  pageSize: number
}) => {
  return useQuery({
    queryKey: ["admin", "cards"],
    queryFn: () =>
      getCards({
        page: fetchDataOptions?.pageIndex,
        limit: fetchDataOptions?.pageSize,
      }),
  })
}
