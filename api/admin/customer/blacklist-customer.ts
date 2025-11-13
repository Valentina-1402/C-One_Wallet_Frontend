import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface BlacklistCustomerProps {
  organizationId: string
  customerId: string
  type: "blacklist" | "whiltelist"
}

const blacklistCustomer = async ({
  organizationId,
  customerId,
  type,
}: BlacklistCustomerProps) => {
  const { data } = await api.post(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CUSTOMER}/status/${type}`,
    { organizationId, customerId }
  )
  return data.data
}

export const useBlacklistCustomer = () => {
  const queryClient = useQueryClient()
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: blacklistCustomer,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["admin", "customers"])
      successToast("Customer status updated")
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
