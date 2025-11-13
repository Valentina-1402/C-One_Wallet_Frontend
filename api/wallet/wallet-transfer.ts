import useNotification from "@/components/useNotification";
import { GeneralContext } from "@/context/GeneralContext";
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useContext } from "react";

const walletTransfer = async (payload: any) => {
  const { data } = await api.post(`${API_ENDPOINTS.WALLET}/transfer`, payload);
  return data.data
}

export const useWalletTransferMutation = () => {
  const router = useRouter()
  const { customer } = useContext(GeneralContext)
  const queryClient = useQueryClient();
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: walletTransfer,
    onSuccess: (_data) => {
      queryClient.invalidateQueries(["wallets"], { exact: true })
      router.push(`/dashboard/wallets/${customer.id}/associated-accounts`)
    },
    onError: (e) =>{
      console.error(e);
      errorToast(displayErrorMessage(e))
    }
  })
}