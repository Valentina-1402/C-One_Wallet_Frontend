import { useRouter } from "next/router"
import { useQuery } from "@tanstack/react-query"

import {
  GenericQueryResponse,
  QueryPayload,
  ResponseInterface,
  Transaction,
} from "@/types/types"
import { API_ENDPOINTS } from "@/lib/api-endpoints"
import api from "@/lib/http"
import usePagination from "@/hooks/usePagination"
import { convertToFilterFormat } from "@/components/ui/data-table/data-table-helpers"

export const getWalletTransactions = async (
  payload: QueryPayload,
  id?: string
) => {
  const { data } = await api.get<
    ResponseInterface<GenericQueryResponse<Transaction>>
  >(
    `${API_ENDPOINTS.WALLET}/transactions/by-owner/${id}?page=${payload.page}&limit=${payload.limit}&sortOrder=DESC&filter=${payload.filter}`
  )
  return data
}
export const useGetWalletTransactionsQuery = (id: string) => {
  const { pageIndex, pageSize, columnFilters, filters } = usePagination()
  const router = useRouter()
  const isFiltered = columnFilters.length > 0
  console.log("columnFilters: ", columnFilters)

  const searchObject = isFiltered
    ? { [columnFilters[0]?.id]: `${columnFilters[0]?.value}` }
    : {}
  return useQuery({
    queryKey: [
      "wallets",
      id,
      "transactions",
      { pageIndex, pageSize },
      columnFilters,
      filters,
    ],
    queryFn: () =>
      getWalletTransactions(
        {
          page: pageIndex,
          limit: pageSize,
          filter: JSON.stringify({
            ...searchObject,
            ...convertToFilterFormat(filters),
          }),
        },
        id
      ),
    enabled: router.isReady && id !== undefined && id !== null,
    keepPreviousData: true,
  })
}
