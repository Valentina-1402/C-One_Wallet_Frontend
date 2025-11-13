import { useQuery } from "@tanstack/react-query"

import {
  AdminOrganizations,
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getOrganizations = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<AdminOrganizations>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}

export const useGetOrganizations = (fetchDataOptions: {
  pageIndex: number
  pageSize: number
}) => {
  return useQuery({
    queryKey: ["admin", "organizations", fetchDataOptions],
    queryFn: () =>
      getOrganizations({
        page: fetchDataOptions?.pageIndex,
        limit: fetchDataOptions?.pageSize,
      }),
  })
}
