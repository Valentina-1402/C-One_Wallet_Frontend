import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const verifyCustomer = async ({
  customerId,
  verify,
}: {
  customerId: string
  verify: boolean
}) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CUSTOMER}/${customerId}/verify`,
    { verify }
  )
  return data
}

export const useVerifyCustomer = (customerId: string) => {
  const { errorToast } = useNotification()
  const query = useQueryClient()
  return useMutation({
    mutationFn: verifyCustomer,
    onSuccess: (data) => {
      query.invalidateQueries(["admin", "customers", customerId])
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
