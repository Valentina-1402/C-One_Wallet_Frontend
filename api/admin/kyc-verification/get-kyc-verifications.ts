import {
  GenericQueryResponse,
  GetKycVerification,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getKycVerifications = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<GetKycVerification>>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.VERIFICATIONS}/customers?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
