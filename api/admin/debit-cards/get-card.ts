import { useQuery } from "@tanstack/react-query"

import { GetCardsInterface, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getCard = async (id: string) => {
  const { data } = await api.get<ResponseInterface<GetCardsInterface>>(
    `${API_ENDPOINTS.ADMIN}/${API_ENDPOINTS.CARDS}/core/card/${id}`
  )
  return data
}

export const useGetCard = (id: string) => {
  return useQuery({
    queryKey: ["admin", "cards", id],
    queryFn: () => getCard(id),
    enabled: id !== null && id !== undefined,
    onError: (e) => {
      console.error(e)
    },
  })
}
