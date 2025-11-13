import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import { GetWalletBalanceAggregate, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getWalletBalanceAggregate = async (
  organizationId: string,
  ownerId?: string
) => {
  const { data } = await api.get<ResponseInterface<GetWalletBalanceAggregate>>(
    `${
      API_ENDPOINTS.WALLET
    }/virtual-balance/aggregate?organizationId=${organizationId}&${
      ownerId ? "ownerId=" + ownerId : ""
    }`
  )
  return data
}
export const useGetWalletBalanceAggregate = (
  organizationId: string,
  ownerId?: string
) => {
  const router = useRouter()
  return useQuery({
    queryKey: ["wallets-balance-aggregate", organizationId, ownerId],
    queryFn: () => getWalletBalanceAggregate(organizationId, ownerId),
    enabled: router.isReady && !!organizationId,
  })
}
