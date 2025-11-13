import { useMutation, useQueryClient } from "@tanstack/react-query"
import { AxiosError } from "axios"
import {
  CreateOrganizationResponse,
  EditOrganizationPayloadTypes,
} from "@/types/types"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

export const editOrganization = async (
  payload: EditOrganizationPayloadTypes
): Promise<CreateOrganizationResponse> => {
  const { data } = await api.put(
    `organization/${payload.organizationId}`,
    payload.data
  )
  return data.data
}

export const useEditOrganzationMutation = () => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: editOrganization,
    onSuccess: () => {
        successToast("Organization updated successfully")
        queryClient.refetchQueries(["organizations"], { exact: true })
    },
    onError: (e: AxiosError) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
