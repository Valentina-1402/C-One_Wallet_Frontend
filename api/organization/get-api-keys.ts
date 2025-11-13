import { useQuery } from "@tanstack/react-query"

import {
  OrganizationAPIKeyResponseInterface,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const getApiKeys = async (organizationId: string) => {
  const res = await api.get<
    ResponseInterface<OrganizationAPIKeyResponseInterface>
  >(`${API_ENDPOINTS.ORGANIZATION}/apikey/${organizationId}`)
  return res.data.data
}

export const useGetApiKeys = (organizationId: string) => {
  const { errorToast } = useNotification()
  return useQuery({
    queryKey: ["apikey", organizationId],
    queryFn: () => getApiKeys(organizationId),
    enabled: organizationId !== null && organizationId !== undefined,
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
