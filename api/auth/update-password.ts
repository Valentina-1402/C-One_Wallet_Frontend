import useNotification from "@/components/useNotification";
import api from "@/lib/http";
import { displayErrorMessage } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";

interface UpdatePasswordPayload {
  emailAddress: string,
  newPassword: string,
  oldPassword: string
}

const updatePassword = async (payload: UpdatePasswordPayload) => {
  const { data } = await api.post("auth/password/update", payload);
  return data
}

export const useUpdatePassword = () => {
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: updatePassword,
    onError: (e) => {
      errorToast(displayErrorMessage(e))
    }
  })
}