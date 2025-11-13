import useNotification from "@/components/useNotification";
import { GeneralContext } from "@/context/GeneralContext";
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext } from "react";

const disable2fa = async () => {
  const { data } = await api.post(`${API_ENDPOINTS.AUTH}/2fa/disable`);
  return data.data
}

export const useDisable2fa = () => {
  const { errorToast, successToast } = useNotification();
  const queryClient = useQueryClient();
  const { setUser, user } = useContext(GeneralContext)
  return useMutation({
    mutationFn: disable2fa,
    onSuccess: (data) => {
      setUser({ ...user, ...data })
      queryClient.setQueryData(["user"], { ...user, ...data })
      successToast("Two-factor authentication disabled")
    },
    onError: (e) => {
      errorToast(displayErrorMessage(e));
    }
  })
}