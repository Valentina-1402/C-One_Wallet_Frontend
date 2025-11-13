import api from "@/lib/http";
import { CreateCustomerPayload } from "@/types/types";

export const createCustomer = async (payload: CreateCustomerPayload) => {
  const  { data } = await api.post("customers", payload);
  return data.data
}
