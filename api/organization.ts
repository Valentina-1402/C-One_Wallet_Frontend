import {
  CreateOrganizationPayloadTypes,
  CreateOrganizationResponse,
  OrganizationTypes,
  VerifyOrganizationPayload,
} from "@/types/types"
import api from "@/lib/http"

export const createOrganization = async (
  payload: CreateOrganizationPayloadTypes
): Promise<CreateOrganizationResponse> => {
  const { data } = await api.post("organization", payload)
  return data.data
}

export const getOrganization = async (
  organizationId?: string
): Promise<OrganizationTypes> => {
  const { data } = await api.get(`organization/${organizationId}`)
  return data.data
}

export const verifyOrganization = async (
  payload: VerifyOrganizationPayload
) => {
  const { data } = await api.put(
    `organization/${payload.organizationId}/verify`,
    payload
  )
  return data.data
}
