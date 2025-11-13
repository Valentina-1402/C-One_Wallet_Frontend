import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { AdminOrganizations, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getOrganizationById = async (id: string) => {
  const res = await api.get<ResponseInterface<AdminOrganizations>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${id}`
  )
  return res.data
}
export const useGetOrganizationById = (id: string) => {
  const router = useRouter()
  return useQuery({
    queryKey: ["admin", "organizations", id],
    queryFn: () => getOrganizationById(id),
    enabled: router.isReady && id !== null && id !== undefined,
  })
}
