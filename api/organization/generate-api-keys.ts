import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  GenerateAPIKeysResponse,
  GenerateApiKeysPayload,
  ResponseInterface,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const generateApiKeys = async (payload: GenerateApiKeysPayload) => {
  const { data } = await api.post<ResponseInterface<GenerateAPIKeysResponse>>(
    `${API_ENDPOINTS.ORGANIZATION}/apikey/generate`,
    payload
  )
  return data.data
}

export const useGenerateApiKeys = (organizationId: string) => {
  const { successToast, errorToast } = useNotification()
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: generateApiKeys,
    onSuccess: () => {
      queryClient.invalidateQueries(["apikey", organizationId])
      successToast("API keys have been reset")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
