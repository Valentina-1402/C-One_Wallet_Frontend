import { useContext } from "react";
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import { GeneralContext } from "@/context/GeneralContext";
import api from "@/lib/http"
import { OrganizationMember } from "@/types/types";
import { useQuery } from "@tanstack/react-query";

const getOrganizationMember = async () : Promise<OrganizationMember> => {
  const { data } = await api.get(`${API_ENDPOINTS.ORGANIZATIONMEMBER}/user`);
  return data.data
}

export const useOrganizationMemberQuery = () => {
  const { setCurrentOrgMember } = useContext(GeneralContext)
  return useQuery({
    queryKey: ["orgMember"],
    queryFn: () => getOrganizationMember(),
    onSuccess: (data) => {
      setCurrentOrgMember(data);
    },
  })
}
