import {
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
  Transaction,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getOrganizationTransactions = async (
  payload: QueryPayload,
  id?: string
) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<Transaction>>
  >(
    `${API_ENDPOINTS.WALLET}/transactions/by-organization/${id}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
