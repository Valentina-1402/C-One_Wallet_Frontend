import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { OrganizationTypes, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

export const getOrganizations = async () => {
  const { data } = await api.get<ResponseInterface<OrganizationTypes[]>>(
    API_ENDPOINTS.ORGANIZATION
  )
  return data.data
}

export const useGetOrganizations = () => {
  const router = useRouter()
  return useQuery({
    queryKey: ["organizations"],
    queryFn: getOrganizations,
    enabled: false,
    onSuccess: (data) => {
      if (!data.length) {
        router.push("/create-organization")
        return
      }
      localStorage.setItem("organizations", JSON.stringify(data))
    },
    onError: (e) => console.error(e),
  })
}
