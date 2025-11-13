import { useQuery } from "@tanstack/react-query"

import { GetFileURLResponseInterface, ResponseInterface } from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"

const getFileUrl = async (fileName: string) => {
  const { data } = await api.get<
    ResponseInterface<GetFileURLResponseInterface>
  >(`${API_ENDPOINTS.UTILITY}/file-url/${fileName}`)
  return data
}

export const useGetFileUrl = (fileName: string) => {
  return useQuery({
    queryKey: ["utility", "file-url", fileName],
    queryFn: () => (fileName ? getFileUrl(fileName) : null),
  })
}
