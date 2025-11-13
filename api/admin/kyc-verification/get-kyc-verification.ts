import { useQuery } from "@tanstack/react-query"

import { GetKycVerification, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getKycVerification = async (verificationId: string) => {
  const { data } = await api.get<ResponseInterface<GetKycVerification>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.VERIFICATIONS}/customers/${verificationId}`
  )
  return data
}

export const useGetKycVerification = (verificationId: string) => {
  return useQuery({
    queryKey: ["admin", "kyc-verifications", verificationId],
    queryFn: () => getKycVerification(verificationId),
    enabled: !!verificationId,
  })
}
