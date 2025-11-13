import { useContext } from "react"
import { useRouter } from "next/router"
import { GeneralContext } from "@/context/GeneralContext"
import { useQuery } from "@tanstack/react-query"

import { AdminCustomer, Customer, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getCustomer = async (id: string) => {
  const { data } = await api.get<ResponseInterface<AdminCustomer>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CUSTOMER}/${id}`
  )
  return data
}

export const useGetCustomer = (id: string) => {
  const router = useRouter()
  return useQuery({
    queryKey: ["admin", "customers", id],
    queryFn: () => getCustomer(id),
    enabled: router.isReady && id !== null && id !== undefined,
  })
}
