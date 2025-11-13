import { useQuery } from "@tanstack/react-query"

import { GetFormProgressResponse } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getFormProgress = async (formName: "kyc_verification") => {
  const { data } = await api.get<GetFormProgressResponse>(
    `${API_ENDPOINTS.FORM_PROGRESS}?formName=${formName}`
  )
  return data
}

export const useGetFormProgress = (formName: "kyc_verification") => {
  return useQuery({
    queryKey: ["form-progress", formName],
    queryFn: () => getFormProgress(formName),
  })
}

export const useLazyGetFormProgress = (formName: "kyc_verification") => {
  return useQuery({
    queryKey: ["form-progress", formName],
    queryFn: () => getFormProgress(formName),
    enabled: false,
  })
}
