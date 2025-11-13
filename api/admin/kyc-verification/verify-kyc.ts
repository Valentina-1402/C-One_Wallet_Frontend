import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

type VerifyKycData = {
  customerTier: string
  reason: string
  accepted: boolean
  status: "pending" | "approved" | "awaiting" | "rejected"
}

type VerifyKycPayload = {
  data: VerifyKycData
  verificationId: string
}
const verifyKyc = async (payload: VerifyKycPayload) => {
  const { data } = await api.patch(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.VERIFICATIONS}/customers/${payload.verificationId}`,
    payload.data
  )
  return data
}

export const useVerifyKyc = () => {
  const { errorToast } = useNotification()
  const query = useQueryClient()
  return useMutation({
    mutationFn: verifyKyc,
    onSuccess: (data) => {
      query.invalidateQueries(["admin", "kyc-verifications"])
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
