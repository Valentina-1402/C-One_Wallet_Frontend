import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import { WalletTypes } from "@/types/types";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

const getWallets = async (ownerId: string): Promise<WalletTypes> => {
  const { data } = await api.get(`${API_ENDPOINTS.WALLET}/list/${ownerId}`);
  return data.data;
}

export const useGetWalletsQuery = (ownerId: string) => {
  const router = useRouter();

  return useQuery({
    queryKey: ["wallets"],
    enabled: ownerId !== null && ownerId !== undefined && router.isReady,
    queryFn: () => getWallets(ownerId),
  })
}