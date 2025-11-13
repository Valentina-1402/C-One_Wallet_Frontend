import { GeneralContext } from "@/context/GeneralContext"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { CurrentUser } from "@/types/types"
import { useQuery } from "@tanstack/react-query"
import { useContext } from "react"

const getCurrentUser = async () : Promise<CurrentUser> => {
  const { data } = await api.get(`${API_ENDPOINTS.AUTH}/current-user`)
  return data.data
}

export const useGetCurrentUser = () => {
  const { setUser, user } = useContext(GeneralContext)
  return useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    enabled: !user,
    onSuccess: (data) => {
      setUser(data)
    },
    onError: (e) => {
      console.error(e)
    }
  })
}