import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

interface DeleteCustomerProps {
  id: string
}

const deleteCustomer = async ({ id }: DeleteCustomerProps) => {
  const { data } = await api.delete(`${API_ENDPOINTS.ADMIN}/${id}`)
  return data
}

export const useAdminDeleteCustomer = () => {
  const queryClient = useQueryClient()
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries(["admin", "customers"])
      successToast("Customer deleted successfully")
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
