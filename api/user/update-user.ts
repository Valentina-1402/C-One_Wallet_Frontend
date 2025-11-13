import useNotification from "@/components/useNotification";
import { GeneralContext } from "@/context/GeneralContext";
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import { useContext } from "react";

interface UpdateUserPayload {
  firstName: string
  lastName: string
  middleName?: string
  phoneNumber?: string
}

const updateUser = async (payload: UpdateUserPayload) => {
  const { data } = await api.patch(`${API_ENDPOINTS.AUTH}/user`, payload);
  return data.data
}

export const useUpdateUser = () => {
  const { errorToast, successToast } = useNotification()
  const { setUser, user } = useContext(GeneralContext)
  return useMutation({
    mutationFn: updateUser,
    onSuccess: (data) => {
      setUser({ ...user, ...data })
      successToast("User profile updated successfully");
    },
    onError: (e) => {
      console.error(e);
      errorToast(displayErrorMessage(e));
    }
  })
}