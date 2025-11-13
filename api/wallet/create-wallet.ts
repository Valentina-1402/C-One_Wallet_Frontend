import useNotification from "@/components/useNotification";
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils";
import { CreateWalletPayload, CreateWalletResponse } from "@/types/types";
import { useMutation } from "@tanstack/react-query";

const createWallet = async (payload: CreateWalletPayload) : Promise<CreateWalletResponse> =>{
  const { data } = await api.post(`${API_ENDPOINTS.WALLET}/create`, payload);
  return data.data;
}

export const useCreateWalletMutation = () => {
  const { errorToast } = useNotification();
  return useMutation({
    mutationFn: createWallet,
    onError: (e) => {
      console.error(e);
      errorToast(displayErrorMessage(e));
    }
  })
}