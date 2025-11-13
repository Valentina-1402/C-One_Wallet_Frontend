import { useMutation } from "@tanstack/react-query"

import { VerifySignInTypes } from "@/types/types"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const verifyOtp = async ({
  otpCode,
  id,
  userIdentifier,
}: VerifySignInTypes) => {
  const res = await api.post("auth/otp/verify", { otpCode, id, userIdentifier })
  return res
}

export const useVerifyOtp = () => {
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: verifyOtp,
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
