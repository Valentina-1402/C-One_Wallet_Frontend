import {
  Customer,
  GenericQueryResponse,
  GetCustomers,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getCustomers = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<Customer>>
  >(
    `${API_ENDPOINTS.CUSTOMER}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
