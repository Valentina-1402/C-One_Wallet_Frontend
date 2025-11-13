import { useRouter } from "next/router"
import { useMutation } from "@tanstack/react-query"

import {
  UpgradeAccountTierPayload,
  VerifyKycInputs,
  VerifyKycResponse,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

const upgradeCustomer = async (
  payload: UpgradeAccountTierPayload
): Promise<VerifyKycResponse> => {
  const { data } = await api.put(
    `${API_ENDPOINTS.CUSTOMER}/${payload.customerId}/upgrade`,
    payload
  )
  return data.data
}
export const useUpgradeCustomerMutation = () => {
  const router = useRouter()
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: upgradeCustomer,
    onSuccess: (data) => {
      router.push(`/dashboard/wallets/kyc-verified?tier=${+data.tier + 1}`)
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
