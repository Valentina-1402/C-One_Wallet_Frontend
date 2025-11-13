import { useContext } from "react"
import { OrganizationContext } from "@/context/OrganizationContext"
import { useQuery } from "@tanstack/react-query"

import { OrganizationTypes } from "@/types/types"
import api from "@/lib/http"

const getOrganization = async (
  organizationId?: string
): Promise<OrganizationTypes> => {
  const { data } = await api.get(`organization/${organizationId}`)
  return data.data
}

export const useGetOrganizationQuery = (organizationId: string) => {
  const { setCurrentOrganization, currentOrganization } =
    useContext(OrganizationContext)
  return useQuery({
    queryKey: ["organizations", organizationId],
    queryFn: () => getOrganization(organizationId),
    enabled: organizationId !== undefined,
    onSuccess: (data) => {
      setCurrentOrganization({
        ...currentOrganization,
        ...data,
      } as OrganizationTypes)
    },
    onError: (e) => console.error(e),
  })
}
