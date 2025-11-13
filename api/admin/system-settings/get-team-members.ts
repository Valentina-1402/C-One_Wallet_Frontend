import { useQuery } from "@tanstack/react-query"

import { AdminGetOrganizationMembers } from "@/types/types"
import api from "@/lib/http"

const getTeamMembers = async () => {
  const { data } = await api.get<AdminGetOrganizationMembers[]>(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/team`
  )
  return data
}

export const useGetTeamMembers = () => {
  return useQuery({
    queryKey: ["admin", "team"],
    queryFn: () => getTeamMembers(),
  })
}
