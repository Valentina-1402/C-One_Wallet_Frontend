import { useMutation } from "@tanstack/react-query"

import { VerifyPasswordTypes } from "@/types/types"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

export const verifyPassword = async ({ password }: VerifyPasswordTypes) => {
  const { data } = await api.post("auth/verify-password", { password })
  return data.data
}

export const useVerifyPasswordMutation = () => {
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: verifyPassword,
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
