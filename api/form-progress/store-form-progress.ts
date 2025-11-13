import { useMutation } from "@tanstack/react-query"

import { StoreFormProgressResponse } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

export interface FormProgressMedia {
  name: string
  fileType: string
  file: string
}

type FormProgressPayload = {
  formName: "kyc_verification"
  progress: number
  data: unknown
  media?: FormProgressMedia[]
}

const storeFormProgress = async (payload: FormProgressPayload) => {
  const { data } = await api.post<StoreFormProgressResponse>(
    API_ENDPOINTS.FORM_PROGRESS,
    payload
  )
  return data
}

export const useStoreFormProgress = () => {
  const { errorToast, successToast } = useNotification()
  return useMutation({
    mutationFn: storeFormProgress,
    onSuccess: () => {
      successToast("Form progress saved")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
