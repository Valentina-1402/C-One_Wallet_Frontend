import { useMutation, useQueryClient } from "@tanstack/react-query"

import { Customer, VerifyKycInputs } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const createCustomer = async (payload: VerifyKycInputs) => {
  const { data } = await api.post(`${API_ENDPOINTS.CUSTOMER}`, payload)
  return data.data
}

export const useCreateCustomer = () => {
  const queryClient = useQueryClient()
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["customers"])
      successToast("Customer created successfully")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    },
  })
}
