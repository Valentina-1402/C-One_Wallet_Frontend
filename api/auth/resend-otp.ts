import { useMutation } from "@tanstack/react-query"
import Cookies from "js-cookie"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const resendOtp = async ({ emailAddress }: { emailAddress: string }) => {
  const res = await api.post(`${API_ENDPOINTS.AUTH}/otp/resend`, {
    emailAddress,
  })
  return res.data
}

export const useResendOtp = () => {
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: resendOtp,
    onSuccess: (data) => {
      Cookies.set("otpId", data.id)
      successToast("Otp resent")
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
