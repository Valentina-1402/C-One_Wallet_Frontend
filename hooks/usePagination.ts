import { useRouter } from "next/router"
import { ColumnFiltersState } from "@tanstack/react-table"

import { FilterOption } from "@/types/types"

const usePagination = () => {
  const router = useRouter()
  const { page, limit, search, filters } = router.query
  const pageIndex = page ? +page : 1
  const pageSize = limit ? +limit : 50
  const columnFilters: ColumnFiltersState = search
    ? JSON.parse(search as string)
    : []
  const parsedFilters: FilterOption[] = filters
    ? JSON.parse(filters as string)
    : []
  return {
    pageIndex,
    pageSize,
    columnFilters,
    filters: parsedFilters,
  }
}

export default usePagination
