import { useMutation, useQueryClient } from "@tanstack/react-query"

import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { displayErrorMessage } from "@/lib/utils"
import useNotification from "@/components/useNotification"

export interface UpgradeCustomerPayload {
  firstName?: string;
  lastName?:  string;
  email?:     string;
  phone?:     Phone;
  dob?:       string;
  address?:   Address;
  bvnNumber?: string;
  nin?:       string;
  photo?:     string;
  identity?:  Identity;
}

export interface Address {
  street?:     string;
  street2?:    string;
  city?:       string;
  state?:      string;
  country?:    string;
  postalCode?: string;
}

export interface Identity {
  type?:    string;
  number?:  string;
  country?: string;
  image?:   string;
  front?:   string;
  back?:    string;
}

export interface Phone {
  phoneCountryCode?: string;
  phoneNumber?:      string;
}


interface UpdateCustomerPropTypes {
  payload: UpgradeCustomerPayload
  id: string
}

const updateCustomer = async ({ payload, id }: UpdateCustomerPropTypes) => {
  const { data } = await api.put(`${API_ENDPOINTS.CUSTOMER}/${id}`, payload)
  return data.data
}

export const useUpdateCustomerMutation = () => {
  const queryClient = useQueryClient()
  const { successToast, errorToast } = useNotification()
  return useMutation({
    mutationFn: updateCustomer,
    onSuccess: (data) => {
      queryClient.invalidateQueries(["customers"])
      successToast("Customer updated successfully")
    },
    onError: (e) => {
      console.error(e)
      errorToast(displayErrorMessage(e))
    },
  })
}
