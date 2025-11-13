import useNotification from "@/components/useNotification";
import { API_ENDPOINTS } from "@/lib/api-endpoints";
import api from "@/lib/http";
import { displayErrorMessage } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import Cookies from "js-cookie";

const setOrganizationToken = async ({ organizationId }: { organizationId?: string }) : Promise<{ businessToken: string }> => {
  const { data } = await api.post(`${API_ENDPOINTS.ORGANIZATION}/set`, { organizationId });
  return data.data;
}

export const useSetOrganzationMutation = () => {
  const { errorToast } = useNotification()
  return useMutation({
    mutationFn: setOrganizationToken,
    onSuccess: (data) => {
      Cookies.set("c1-business-token", data.businessToken)
    },
    onError: (e: AxiosError) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}