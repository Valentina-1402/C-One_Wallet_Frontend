import { GeneralContext } from "@/context/GeneralContext";
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { Customer } from "@/types/types";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useContext } from "react";

const getCustomer = async (id: string) : Promise<Customer> => {
  const { data } = await api.get(`${API_ENDPOINTS.CUSTOMER}/${id}`);
  return data.data
}

export const useCustomerQuery = (id: string) => {
  const { setCustomer } = useContext(GeneralContext)
  const router = useRouter()
  return useQuery({
    queryKey: ["customers", id],
    queryFn: () => getCustomer(id),
    enabled: router.isReady && id !== null && id !== undefined,
    onSuccess: (data) => {
      setCustomer(data);
    },
  })
}