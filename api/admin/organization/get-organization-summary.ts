import { useQuery } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { GetOrganizationSummary, ResponseInterface } from "@/types/types"

const getOrganizationSummary = async () => {
  const res = await api.get<ResponseInterface<GetOrganizationSummary>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/summary`
  )
  return res.data
}
export const useGetOrganizationSummary = () => {
  return useQuery({
    queryKey: ["admin", "organization-summary"],
    queryFn: () => getOrganizationSummary(),
  })
}
