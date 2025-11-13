import { useQuery } from "@tanstack/react-query"

import { OrganizationMember } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getOrganizationMembers = async (): Promise<
  OrganizationMember[]
> => {
  const { data } = await api.get(`${API_ENDPOINTS.ORGANIZATIONMEMBER}`)
  return data.data
}

export const useOrganizationMembersQuery = () => {
  return useQuery({
    queryKey: ["orgMembers"],
    queryFn: getOrganizationMembers,
  })
}
