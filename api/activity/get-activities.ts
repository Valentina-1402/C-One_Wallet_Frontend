import { useQuery } from "@tanstack/react-query"

import { Activity } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getActivites = async (): Promise<Activity> => {
  const { data } = await api.get(`${API_ENDPOINTS.ACTIVITIES}`)
  return data.data
}

export const useGetActivitiesQuery = () => {
  return useQuery({
    queryKey: ["activities"],
    queryFn: getActivites,
  })
}
