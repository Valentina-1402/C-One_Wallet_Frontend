import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

const resolveAccountName = async (payload: any) => {
  const { data } = await api.post(`${API_ENDPOINTS.WALLETPROVIDERS}/resolve/account-name`, payload);
  return data.data;
}
export const useResolveAccountNameMutation = () => {
  const [accountName, setAccountName] = useState("");
  return {
    ...useMutation({
      mutationFn: resolveAccountName,
      onSuccess: (data) => {
        setAccountName(data.data.account_name);
      },
      onError: (e) => {
        console.error(e);
        setAccountName("");
      }
    }),
    accountName
  }
}