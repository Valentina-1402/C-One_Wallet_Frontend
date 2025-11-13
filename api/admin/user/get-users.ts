import {
  GenericQueryResponse,
  GetAdminUsersResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getUsers = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<GetAdminUsersResponse>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.USERS}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
