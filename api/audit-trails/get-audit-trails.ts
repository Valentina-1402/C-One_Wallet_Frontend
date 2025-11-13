import { useQuery } from "@tanstack/react-query"

import {
  AuditTrail,
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getAuditTrails = async (payload: QueryPayload) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<AuditTrail>>
  >(
    `${API_ENDPOINTS.AUDITTRAILS}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
