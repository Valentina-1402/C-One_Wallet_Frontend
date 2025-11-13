import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import {
  AdminGetOrganizationMembersResponse,
  FetchDataOptions,
  QueryPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

type Payload = {
  organizationId: string
  queryPayload: QueryPayload
}
const getOrganizationMembers = async ({
  organizationId,
  queryPayload,
}: Payload) => {
  const { data } = await api.get<
    ResponseInterface<AdminGetOrganizationMembersResponse>
  >(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.ORGANIZATION}/${organizationId}/members??page=${queryPayload.page}&limit=${queryPayload.limit}&sortOrder=DESC`
  )
  return data
}

export const useGetOrganizationMembers = ({
  organizationId,
  fetchDataOptions,
}: {
  organizationId: string
  fetchDataOptions: FetchDataOptions
}) => {
  const router = useRouter()
  return useQuery({
    queryKey: ["admin", "organization-members", fetchDataOptions],
    queryFn: () =>
      getOrganizationMembers({
        organizationId,
        queryPayload: {
          page: fetchDataOptions?.pageIndex,
          limit: fetchDataOptions?.pageSize,
        },
      }),
    enabled:
      router.isReady && organizationId !== null && organizationId !== undefined,
  })
}
